import { CartService } from './cart.service';
import { User } from '../users/user.entity';
declare class AddCartDto {
    productId: string;
    quantity?: number;
}
declare class UpdateCartDto {
    quantity: number;
}
export declare class CartController {
    private svc;
    constructor(svc: CartService);
    getCart(user: User): Promise<void>;
    addItem(user: User, dto: AddCartDto): Promise<import("./cart-item.entity").CartItem>;
    update(user: User, id: string, dto: UpdateCartDto): Promise<import("./cart-item.entity").CartItem>;
    remove(user: User, id: string): Promise<import("./cart-item.entity").CartItem>;
    clear(user: User): Promise<{
        message: string;
    }>;
}
export {};
