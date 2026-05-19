import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, RefreshDto, VerifyEmailDto } from './auth.dto';
import { User } from '../users/user.entity';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        message: string;
        email: string;
    }>;
    verifyEmail(dto: VerifyEmailDto): Promise<{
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
    logout(user: User): Promise<{
        message: string;
    }>;
    getMe(user: User): Promise<{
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
