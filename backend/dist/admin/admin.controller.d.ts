import { AdminService, CreateProductDto, UpdateProductDto, UpdateOrderStatusDto } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getDashboard(): Promise<{
        totalUsers: number;
        totalOrders: number;
        totalProducts: number;
        pendingOrders: number;
        recentOrders: import("../orders/order.entity").Order[];
    }>;
    getProducts(): Promise<import("../products/product.entity").Product[]>;
    createProduct(dto: CreateProductDto): Promise<import("../products/product.entity").Product>;
    updateProduct(id: string, dto: UpdateProductDto): Promise<import("../products/product.entity").Product>;
    deleteProduct(id: string): Promise<{
        message: string;
    }>;
    getOrders(): Promise<import("../orders/order.entity").Order[]>;
    updateOrderStatus(id: string, dto: UpdateOrderStatusDto): Promise<import("../orders/order.entity").Order>;
    getPlans(): Promise<import("../plans/house-plan.entity").HousePlan[]>;
    deletePlan(id: string): Promise<{
        message: string;
    }>;
    getUsers(): Promise<import("../users/user.entity").User[]>;
    updateUserRole(id: string, role: string): Promise<import("../users/user.entity").User>;
}
