import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { RegisterDto, LoginDto, RefreshDto } from './auth.dto';
import { MailerService } from '@nestjs-modules/mailer';
export declare class AuthService {
    private userRepo;
    private jwtService;
    private readonly mailerService;
    constructor(userRepo: Repository<User>, jwtService: JwtService, mailerService: MailerService);
    private generateTokens;
    register(dto: RegisterDto): Promise<{
        message: string;
        email: string;
    }>;
    verifyEmail(email: string, code: string): Promise<{
        success: boolean;
        message: string;
    }>;
    login(dto: LoginDto): Promise<{
        user: {
            id: string;
            email: string;
            fullName: string;
            phone: string;
            avatar: string;
            role: string;
            isVerified: boolean;
            verificationCode: string;
            cartItems: import("../cart/cart-item.entity").CartItem[];
            orders: import("../orders/order.entity").Order[];
            createdAt: Date;
            updatedAt: Date;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    refresh(dto: RefreshDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    getMe(userId: string): Promise<{
        id: string;
        email: string;
        fullName: string;
        phone: string;
        avatar: string;
        role: string;
        isVerified: boolean;
        verificationCode: string;
        cartItems: import("../cart/cart-item.entity").CartItem[];
        orders: import("../orders/order.entity").Order[];
        createdAt: Date;
        updatedAt: Date;
    }>;
}
