import { Repository } from 'typeorm';
import { CartItem } from './cart-item.entity';
import { Product } from '../products/product.entity';
export declare class CartService {
    private cartRepo;
    private productRepo;
    constructor(cartRepo: Repository<CartItem>, productRepo: Repository<Product>);
    getCart(userId: string): Promise<void>;
    addItem(userId: string, productId: string, quantity?: number): Promise<CartItem>;
    updateQuantity(userId: string, itemId: string, quantity: number): Promise<CartItem>;
    removeItem(userId: string, itemId: string): Promise<CartItem>;
    clearCart(userId: string): Promise<{
        message: string;
    }>;
}
