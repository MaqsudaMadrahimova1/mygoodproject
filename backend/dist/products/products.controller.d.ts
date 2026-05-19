import { ProductsService } from './products.service';
export declare class ProductsController {
    private svc;
    constructor(svc: ProductsService);
    findAll(styleId?: string, category?: string, search?: string): Promise<import("./product.entity").Product[]>;
    findOne(id: string): Promise<import("./product.entity").Product>;
}
