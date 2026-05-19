import { HousePlan } from '../plans/house-plan.entity';
import { Recommendation } from './recommendation.entity';
export declare class InteriorStyle {
    id: string;
    name: string;
    description: string;
    images: string[];
    primaryColor: string;
    accentColor: string;
    tags: string[];
    isActive: boolean;
    plan: HousePlan;
    planId: string;
    recommendations: Recommendation[];
    createdAt: Date;
}
