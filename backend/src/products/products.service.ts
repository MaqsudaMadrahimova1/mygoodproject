import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Product } from './product.entity'

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(Product) private repo: Repository<Product>) {}

  findAll(filters: { styleId?: string; category?: string; search?: string }) {
    const query = this.repo.createQueryBuilder('p')
      .where('p.isActive = :active', { active: true })

    if (filters.styleId)  query.andWhere('p.styleId = :styleId',  { styleId: filters.styleId })
    if (filters.category) query.andWhere('p.category = :category', { category: filters.category })
    if (filters.search)   query.andWhere('p.name ILIKE :search',   { search: `%${filters.search}%` })

    return query.orderBy('p.createdAt', 'DESC').getMany()
  }

  async findOne(id: string) {
    const p = await this.repo.findOne({ where: { id } })
    if (!p) throw new NotFoundException('Mahsulot topilmadi')
    return p
  }
}
