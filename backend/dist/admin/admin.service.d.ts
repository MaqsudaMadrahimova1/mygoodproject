import { Repository } from 'typeorm';
import { Product } from '../products/product.entity';
import { Order } from '../orders/order.entity';
import { User } from '../users/user.entity';
import { HousePlan } from '../plans/house-plan.entity';
export declare class CreateProductDto {
    name: string;
    description: string;
    price: number;
    category: string;
    imageUrl: string;
    inStock?: boolean;
    styleId?: string;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
    imageUrl?: string;
    inStock?: boolean;
}
export declare class UpdateOrderStatusDto {
    status: string;
}
export declare class AdminService {
    private productRepo;
    private orderRepo;
    private userRepo;
    private planRepo;
    constructor(productRepo: Repository<Product>, orderRepo: Repository<Order>, userRepo: Repository<User>, planRepo: Repository<HousePlan>);
    getDashboard(): Promise<{
        totalUsers: number;
        totalOrders: number;
        totalProducts: number;
        pendingOrders: number;
        recentOrders: Order[];
    }>;
    findAllProducts(): Promise<Product[]>;
    createProduct(dto: CreateProductDto): Promise<Product>;
    updateProduct(id: string, dto: UpdateProductDto): Promise<Product>;
    deleteProduct(id: string): Promise<{
        message: string;
    }>;
    findAllOrders(): Promise<Order[]>;
    updateOrderStatus(id: string, dto: UpdateOrderStatusDto): Promise<Order>;
    findAllPlans(): Promise<HousePlan[]>;
    deletePlan(id: string): Promise<{
        message: string;
    }>;
    findAllUsers(): Promise<User[]>;
    updateUserRole(id: string, role: string): Promise<User>;
}
