import { InteriorStyle } from './interior-style.entity';
import { Product } from '../products/product.entity';
export declare class Recommendation {
    id: string;
    style: InteriorStyle;
    product: Product;
    priority: number;
}
