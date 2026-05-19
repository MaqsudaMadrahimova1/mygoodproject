import { PlansService } from './plans.service';
export declare class PlansController {
    private plansService;
    constructor(plansService: PlansService);
    findAll(type?: string): Promise<import("./house-plan.entity").HousePlan[]>;
    findOne(id: string): Promise<import("./house-plan.entity").HousePlan>;
}
