import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { InteriorStyle } from './interior-style.entity'

@Injectable()
export class InteriorsService {
  constructor(
    @InjectRepository(InteriorStyle) private repo: Repository<InteriorStyle>
  ) {}

  findAll(planId?: string) {
    const where: any = { isActive: true }
    if (planId) where.planId = planId
    return this.repo.find({ where, order: { createdAt: 'ASC' } })
  }

  async findOne(id: string) {
    const style = await this.repo.findOne({ where: { id } })
    if (!style) throw new NotFoundException('Interer topilmadi')
    return style
  }
}
