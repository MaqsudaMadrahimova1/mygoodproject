import { Repository } from 'typeorm';
import { InteriorStyle } from './interior-style.entity';
export declare class InteriorsService {
    private repo;
    constructor(repo: Repository<InteriorStyle>);
    findAll(planId?: string): Promise<InteriorStyle[]>;
    findOne(id: string): Promise<InteriorStyle>;
}
