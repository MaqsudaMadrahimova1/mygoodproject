import { CartItem } from '../cart/cart-item.entity';
import { Order } from '../orders/order.entity';
export declare class User {
    id: string;
    email: string;
    fullName: string;
    phone: string;
    avatar: string;
    passwordHash: string;
    role: string;
    refreshToken: string;
    isVerified: boolean;
    verificationCode: string;
    cartItems: CartItem[];
    orders: Order[];
    createdAt: Date;
    updatedAt: Date;
}
