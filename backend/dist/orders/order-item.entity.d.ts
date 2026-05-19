import { Order } from './order.entity';
import { Product } from '../products/product.entity';
export declare class OrderItem {
    id: string;
    order: Order;
    product: Product;
    productId: string;
    quantity: number;
    price: number;
}
