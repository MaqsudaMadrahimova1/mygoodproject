import { User } from './user.entity';
import { UsersService, UpdateProfileDto, ChangePasswordDto } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(user: User): Promise<{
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
    updateProfile(user: User, dto: UpdateProfileDto): Promise<{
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
    changePassword(user: User, dto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    getMyOrders(user: User): Promise<import("../orders/order.entity").Order[]>;
}
