import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { HousePlan } from './house-plan.entity'

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(HousePlan) private repo: Repository<HousePlan>
  ) {}

  async findAll(type?: string) {
    if (type) {
      return this.repo.find({ where: { type: type as 'kvartira' | 'hovli' } })
    }
    return this.repo.find()
  }
  async findOne(id: string) {
    const plan = await this.repo.findOne({ where: { id } })
    if (!plan) throw new NotFoundException('Reja topilmadi')
    return plan
  }
}
