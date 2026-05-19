import { InteriorStyle } from '../interiors/interior-style.entity';
export declare class HousePlan {
    id: string;
    type: 'kvartira' | 'hovli';
    name: string;
    areaM2: number;
    rooms: number;
    floors: number;
    landArea: number;
    price: number;
    bathrooms: number;
    imageUrl: string;
    description: string;
    tags: string[];
    isActive: boolean;
    styles: InteriorStyle[];
    createdAt: Date;
}
