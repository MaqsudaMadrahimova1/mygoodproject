import {
  Injectable, ConflictException,
  UnauthorizedException, NotFoundException,
  BadRequestException,
} from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { User } from '../users/user.entity'
import { RegisterDto, LoginDto, RefreshDto } from './auth.dto'
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    private jwtService: JwtService,
    private readonly mailerService: MailerService,
  ) {}

  private generateTokens(user: User) {
    const payload = { sub: user.id, email: user.email }
    return {
      accessToken: this.jwtService.sign(payload, {
        secret: process.env.JWT_SECRET || 'secret',
        expiresIn: process.env.JWT_EXPIRES_IN || '15m',
      }),
      refreshToken: this.jwtService.sign(payload, {
        secret: process.env.JWT_REFRESH_SECRET || 'refresh_secret',
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
      }),
    }
  }

  
    async register(dto: RegisterDto) {
      const exists = await this.userRepo.findOne({ where: { email: dto.email } });
      if (exists) throw new ConflictException('Bu email allaqachon ro\'yxatdan o\'tgan');
  
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
      const passwordHash = await bcrypt.hash(dto.password, 10);
  
      const user = this.userRepo.create({ 
        ...dto, 
        passwordHash,
        verificationCode: verificationCode // User Entity-da bo'lishi shart!
      });
      
      // Bazaga saqlaymiz
      await this.userRepo.save(user);
  
      // Email yuborish
      try {
        await this.mailerService.sendMail({
          to: dto.email, // <-- BU YERDA dto.email BO'LISHI SHART!
          subject: 'Hobi.uz - Tasdiqlash kodi',
          html: `<b>Sizning kodingiz: ${verificationCode}</b>`,
        });
      } catch (error) {
        console.error('Email yuborishda xato:', error);
      }
  
      const tokens = this.generateTokens(user);
      await this.userRepo.update(user.id, { 
        refreshToken: await bcrypt.hash(tokens.refreshToken, 10) 
      });
  
      const { passwordHash: _, refreshToken: __, ...safeUser } = user;
      return { 
        message: 'Kod emailingizga yuborildi. Iltimos, uni tasdiqlang.',
        email: user.email 
      };
    }

    
    async verifyEmail(email: string, code: string) {
      // 1. Foydalanuvchini email bo'yicha qidiramiz
      const user = await this.userRepo.findOne({ where: { email } });
    
      if (!user) {
        throw new NotFoundException('Foydalanuvchi topilmadi');
      }
    
      // 2. Bazadagi kodni va kelgan kodni string'ga o'tkazib, bo'sh joylardan tozalaymiz
      // Bu typeof muammolarini (number vs string) hal qiladi
      const dbCode = String(user.verificationCode).trim();
      const inputCode = String(code).trim();
    
      console.log(`Tekshirilmoqda: Baza(${dbCode}) === Input(${inputCode})`);
    
      if (dbCode !== inputCode) {
        throw new BadRequestException('Xato kod kiritildi!');
      }
    
      // 3. Tasdiqlash muvaffaqiyatli
      user.isVerified = true;
      user.verificationCode = null; // Keyingi safar xato bermasligi uchun kodni tozalaymiz
      
      await this.userRepo.save(user);
    
      return { 
        success: true,
        message: 'Email muvaffaqiyatli tasdiqlandi!' 
      };
    }


  async login(dto: LoginDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } })
    if (!user) throw new UnauthorizedException('Email yoki parol noto\'g\'ri')

    const valid = await bcrypt.compare(dto.password, user.passwordHash)
    if (!valid) throw new UnauthorizedException('Email yoki parol noto\'g\'ri')

    const tokens = this.generateTokens(user)
    await this.userRepo.update(user.id, { refreshToken: await bcrypt.hash(tokens.refreshToken, 10) })

    const { passwordHash: _, refreshToken: __, ...safeUser } = user
    return { ...tokens, user: safeUser }
  }

  async refresh(dto: RefreshDto) {
    try {
      const payload = this.jwtService.verify(dto.refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'refresh_secret',
      })
      const user = await this.userRepo.findOne({ where: { id: payload.sub } })
      if (!user || !user.refreshToken) throw new UnauthorizedException()

      const match = await bcrypt.compare(dto.refreshToken, user.refreshToken)
      if (!match) throw new UnauthorizedException()

      const tokens = this.generateTokens(user)
      await this.userRepo.update(user.id, { refreshToken: await bcrypt.hash(tokens.refreshToken, 10) })
      return tokens
    } catch {
      throw new UnauthorizedException('Token muddati tugagan')
    }
  }

  async logout(userId: string) {
    await this.userRepo.update(userId, { refreshToken: null })
    return { message: 'Muvaffaqiyatli chiqdingiz' }
  }

  async getMe(userId: string) {
    const user = await this.userRepo.findOne({ where: { id: userId } })
    if (!user) throw new NotFoundException()
    const { passwordHash: _, refreshToken: __, ...safe } = user
    return safe
  }
}
