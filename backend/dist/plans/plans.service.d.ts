import { Repository } from 'typeorm';
import { HousePlan } from './house-plan.entity';
export declare class PlansService {
    private repo;
    constructor(repo: Repository<HousePlan>);
    findAll(type?: string): Promise<HousePlan[]>;
    findOne(id: string): Promise<HousePlan>;
}
