"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const user_entity_1 = require("../users/user.entity");
const mailer_1 = require("@nestjs-modules/mailer");
let AuthService = class AuthService {
    constructor(userRepo, jwtService, mailerService) {
        this.userRepo = userRepo;
        this.jwtService = jwtService;
        this.mailerService = mailerService;
    }
    generateTokens(user) {
        const payload = { sub: user.id, email: user.email };
        return {
            accessToken: this.jwtService.sign(payload, {
                secret: process.env.JWT_SECRET || 'secret',
                expiresIn: process.env.JWT_EXPIRES_IN || '15m',
            }),
            refreshToken: this.jwtService.sign(payload, {
                secret: process.env.JWT_REFRESH_SECRET || 'refresh_secret',
                expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
            }),
        };
    }
    async register(dto) {
        const exists = await this.userRepo.findOne({ where: { email: dto.email } });
        if (exists)
            throw new common_1.ConflictException('Bu email allaqachon ro\'yxatdan o\'tgan');
        const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
        const passwordHash = await bcrypt.hash(dto.password, 10);
        const user = this.userRepo.create({
            ...dto,
            passwordHash,
            verificationCode: verificationCode
        });
        await this.userRepo.save(user);
        try {
            await this.mailerService.sendMail({
                to: dto.email,
                subject: 'Hobi.uz - Tasdiqlash kodi',
                html: `<b>Sizning kodingiz: ${verificationCode}</b>`,
            });
        }
        catch (error) {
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
    async verifyEmail(email, code) {
        const user = await this.userRepo.findOne({ where: { email } });
        if (!user) {
            throw new common_1.NotFoundException('Foydalanuvchi topilmadi');
        }
        const dbCode = String(user.verificationCode).trim();
        const inputCode = String(code).trim();
        console.log(`Tekshirilmoqda: Baza(${dbCode}) === Input(${inputCode})`);
        if (dbCode !== inputCode) {
            throw new common_1.BadRequestException('Xato kod kiritildi!');
        }
        user.isVerified = true;
        user.verificationCode = null;
        await this.userRepo.save(user);
        return {
            success: true,
            message: 'Email muvaffaqiyatli tasdiqlandi!'
        };
    }
    async login(dto) {
        const user = await this.userRepo.findOne({ where: { email: dto.email } });
        if (!user)
            throw new common_1.UnauthorizedException('Email yoki parol noto\'g\'ri');
        const valid = await bcrypt.compare(dto.password, user.passwordHash);
        if (!valid)
            throw new common_1.UnauthorizedException('Email yoki parol noto\'g\'ri');
        const tokens = this.generateTokens(user);
        await this.userRepo.update(user.id, { refreshToken: await bcrypt.hash(tokens.refreshToken, 10) });
        const { passwordHash: _, refreshToken: __, ...safeUser } = user;
        return { ...tokens, user: safeUser };
    }
    async refresh(dto) {
        try {
            const payload = this.jwtService.verify(dto.refreshToken, {
                secret: process.env.JWT_REFRESH_SECRET || 'refresh_secret',
            });
            const user = await this.userRepo.findOne({ where: { id: payload.sub } });
            if (!user || !user.refreshToken)
                throw new common_1.UnauthorizedException();
            const match = await bcrypt.compare(dto.refreshToken, user.refreshToken);
            if (!match)
                throw new common_1.UnauthorizedException();
            const tokens = this.generateTokens(user);
            await this.userRepo.update(user.id, { refreshToken: await bcrypt.hash(tokens.refreshToken, 10) });
            return tokens;
        }
        catch {
            throw new common_1.UnauthorizedException('Token muddati tugagan');
        }
    }
    async logout(userId) {
        await this.userRepo.update(userId, { refreshToken: null });
        return { message: 'Muvaffaqiyatli chiqdingiz' };
    }
    async getMe(userId) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException();
        const { passwordHash: _, refreshToken: __, ...safe } = user;
        return safe;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        jwt_1.JwtService,
        mailer_1.MailerService])
], AuthService);
//# sourceMappingURL=auth.service.js.map