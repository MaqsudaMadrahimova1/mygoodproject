import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from './user.entity'
import * as bcrypt from 'bcrypt'
import { IsString, IsOptional, IsEmail, MinLength, Matches } from 'class-validator'

export class UpdateProfileDto {
  @IsOptional() @IsString() fullName?: string
  @IsOptional() @IsEmail() email?: string
  @IsOptional() @IsString() phone?: string
  @IsOptional() @IsString() avatar?: string
}

export class ChangePasswordDto {
  @IsString() currentPassword: string

  @IsString()
  @MinLength(8, { message: 'Parol kamida 8 ta belgidan iborat bo\'lishi kerak' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, {
    message: 'Parol juda oddiy! Kamida 1 ta katta harf, 1 ta kichik harf, 1 ta maxsus belgi va 1 ta son bo\'lishi shart.',
  })
  newPassword: string
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>
  ) {}

  async getProfile(userId: string) {
    const user = await this.userRepo.findOne({ where: { id: userId } })
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi')
    const { passwordHash, refreshToken, verificationCode, ...safe } = user
    return safe
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } })
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi')

    // Email o'zgartirilayotgan bo'lsa, boshqa foydalanuvchida yo'qligini tekshiramiz
    if (dto.email && dto.email !== user.email) {
      const exists = await this.userRepo.findOne({ where: { email: dto.email } })
      if (exists) throw new BadRequestException('Bu email allaqachon band')
    }

    Object.assign(user, dto)
    await this.userRepo.save(user)

    const { passwordHash, refreshToken, verificationCode, ...safe } = user
    return safe
  }

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.userRepo.findOne({ where: { id: userId } })
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi')

    const valid = await bcrypt.compare(dto.currentPassword, user.passwordHash)
    if (!valid) throw new BadRequestException('Joriy parol noto\'g\'ri')

    user.passwordHash = await bcrypt.hash(dto.newPassword, 10)
    await this.userRepo.save(user)

    return { message: 'Parol muvaffaqiyatli o\'zgartirildi' }
  }

  async getMyOrders(userId: string) {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: ['orders', 'orders.items', 'orders.items.product'],
    })
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi')
    return user.orders?.sort((a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ) || []
  }
}