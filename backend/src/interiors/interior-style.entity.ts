import {
  Entity, PrimaryGeneratedColumn, Column,
  ManyToOne, OneToMany, CreateDateColumn, JoinColumn
} from 'typeorm'
import { HousePlan }    from '../plans/house-plan.entity'
import { Product }      from '../products/product.entity'
import { Recommendation } from './recommendation.entity'

@Entity('interior_styles')
export class InteriorStyle {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  name: string

  @Column({ type: 'text', nullable: true })
  description: string
  
  @Column({ type: 'simple-array', nullable: true })
  images: string[]
  @Column({ name: 'primary_color', nullable: true })
  primaryColor: string

  @Column({ name: 'accent_color', nullable: true })
  accentColor: string

  @Column({ type: 'simple-array', nullable: true })
  tags: string[]

  @Column({ default: true })
  isActive: boolean

  @ManyToOne(() => HousePlan, plan => plan.styles, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'plan_id' })
  plan: HousePlan

  @Column({ name: 'plan_id', nullable: true })
  planId: string

  @OneToMany(() => Recommendation, r => r.style)
  recommendations: Recommendation[]

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date
}
