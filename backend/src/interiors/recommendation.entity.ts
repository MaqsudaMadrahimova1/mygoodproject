import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm'
import { InteriorStyle } from './interior-style.entity'
import { Product }       from '../products/product.entity'

@Entity('recommendations')
export class Recommendation {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @ManyToOne(() => InteriorStyle, s => s.recommendations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'style_id' })
  style: InteriorStyle

  @ManyToOne(() => Product, { eager: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'product_id' })
  product: Product

  @Column({ default: 0 })
  priority: number
}
