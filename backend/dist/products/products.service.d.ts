import { Repository } from 'typeorm';
import { Product } from './product.entity';
export declare class ProductsService {
    private repo;
    constructor(repo: Repository<Product>);
    findAll(filters: {
        styleId?: string;
        category?: string;
        search?: string;
    }): Promise<Product[]>;
    findOne(id: string): Promise<Product>;
}
