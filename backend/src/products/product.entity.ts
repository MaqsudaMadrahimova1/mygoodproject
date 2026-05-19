import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn
} from 'typeorm'

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  name: string

  @Column({ type: 'text', nullable: true })
  description: string

  @Column({ type: 'bigint' })
  price: number

  @Column({ name: 'original_price', type: 'bigint', nullable: true })
  originalPrice: number

  @Column({ nullable: true })
  category: string

  @Column({ name: 'image_url', nullable: true })
imageUrl: string

@Column({ nullable: true })
brand: string
  @Column({ type: 'simple-array', nullable: true })
  images: string[]

 

  @Column({ name: 'in_stock', default: true })
  inStock: boolean

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  rating: number

  @Column({ name: 'review_count', default: 0 })
  reviewCount: number

  @Column({ name: 'style_id', nullable: true })
  styleId: string

  @Column({ type: 'simple-array', nullable: true })
  tags: string[]

  @Column({ default: true })
  isActive: boolean

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date
}
