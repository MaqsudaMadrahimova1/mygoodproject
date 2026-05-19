import { OrdersService, CreateOrderDto } from './orders.service';
import { User } from '../users/user.entity';
export declare class OrdersController {
    private svc;
    constructor(svc: OrdersService);
    create(user: User, dto: CreateOrderDto): Promise<import("./order.entity").Order>;
    getMyOrders(user: User): Promise<import("./order.entity").Order[]>;
    getOne(user: User, id: string): Promise<import("./order.entity").Order>;
}
