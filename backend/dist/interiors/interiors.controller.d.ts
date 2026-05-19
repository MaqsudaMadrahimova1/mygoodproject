import { InteriorsService } from './interiors.service';
export declare class InteriorsController {
    private svc;
    constructor(svc: InteriorsService);
    findAll(planId?: string): Promise<import("./interior-style.entity").InteriorStyle[]>;
    findOne(id: string): Promise<import("./interior-style.entity").InteriorStyle>;
}
