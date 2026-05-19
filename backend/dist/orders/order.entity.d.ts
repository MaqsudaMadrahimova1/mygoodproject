import { User } from '../users/user.entity';
import { OrderItem } from './order-item.entity';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export declare class Order {
    id: string;
    user: User;
    userId: string;
    items: OrderItem[];
    total: number;
    status: OrderStatus;
    paymentMethod: string;
    address: {
        fullName: string;
        phone: string;
        city: string;
        district: string;
        street: string;
        apartment?: string;
    };
    notes: string;
    createdAt: Date;
    updatedAt: Date;
}
