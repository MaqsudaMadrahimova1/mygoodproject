import { User } from '../users/user.entity';
import { Product } from '../products/product.entity';
export declare class CartItem {
    id: string;
    user: User;
    userId: string;
    product: Product;
    productId: string;
    quantity: number;
    createdAt: Date;
}
