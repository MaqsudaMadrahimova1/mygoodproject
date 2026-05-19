import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, OneToMany
} from 'typeorm'
import { InteriorStyle } from '../interiors/interior-style.entity'

@Entity('house_plans')
export class HousePlan {
  @PrimaryGeneratedColumn('uuid')
  id: string
  @Column({ default: 'kvartira' })
   type: 'kvartira' | 'hovli'

  @Column()
  name: string

  @Column({ name: 'area_m2', type: 'decimal', precision: 6, scale: 2, nullable: true })
areaM2: number

@Column({ nullable: true })
rooms: number

// house-plan.entity.ts ga qo'shing:
@Column({ nullable: true })
floors: number          // 1, 2, 3

@Column({ name: 'land_area', type: 'decimal', nullable: true })
landArea: number        // sotix da (4, 6, 8...)

@Column({ type: 'decimal', nullable: true })
price: number           // loyiha narxi

@Column({ nullable: true })
bathrooms: number

@Column({ name: 'image_url', nullable: true })
imageUrl: string
  @Column({ type: 'text', nullable: true })
  description: string

  @Column({ type: 'simple-array', nullable: true })
  tags: string[]

  @Column({ default: true })
  isActive: boolean

  @OneToMany(() => InteriorStyle, s => s.plan)
  styles: InteriorStyle[]

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date
}
