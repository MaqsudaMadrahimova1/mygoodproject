import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UpdateProfileDto {
    fullName?: string;
    email?: string;
    phone?: string;
    avatar?: string;
}
export declare class ChangePasswordDto {
    currentPassword: string;
    newPassword: string;
}
export declare class UsersService {
    private userRepo;
    constructor(userRepo: Repository<User>);
    getProfile(userId: string): Promise<{
        id: string;
        email: string;
        fullName: string;
        phone: string;
        avatar: string;
        role: string;
        isVerified: boolean;
        cartItems: import("../cart/cart-item.entity").CartItem[];
        orders: import("../orders/order.entity").Order[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateProfile(userId: string, dto: UpdateProfileDto): Promise<{
        id: string;
        email: string;
        fullName: string;
        phone: string;
        avatar: string;
        role: string;
        isVerified: boolean;
        cartItems: import("../cart/cart-item.entity").CartItem[];
        orders: import("../orders/order.entity").Order[];
        createdAt: Date;
        updatedAt: Date;
    }>;
    changePassword(userId: string, dto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    getMyOrders(userId: string): Promise<import("../orders/order.entity").Order[]>;
}
