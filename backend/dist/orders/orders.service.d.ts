import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { Product } from '../products/product.entity';
import { CartItem } from '../cart/cart-item.entity';
export declare class OrderItemDto {
    productId: string;
    quantity: number;
}
export declare class AddressDto {
    fullName: string;
    phone: string;
    city: string;
    district: string;
    street: string;
    apartment?: string;
}
export declare class CreateOrderDto {
    items: OrderItemDto[];
    address: AddressDto;
    paymentMethod?: string;
    notes?: string;
}
export declare class OrdersService {
    private orderRepo;
    private itemRepo;
    private productRepo;
    private cartRepo;
    constructor(orderRepo: Repository<Order>, itemRepo: Repository<OrderItem>, productRepo: Repository<Product>, cartRepo: Repository<CartItem>);
    create(userId: string, dto: CreateOrderDto): Promise<Order>;
    findMyOrders(userId: string): Promise<Order[]>;
    findOne(id: string, userId: string): Promise<Order>;
}
