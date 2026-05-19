import {
    Entity, PrimaryGeneratedColumn, Column,
    ManyToOne, JoinColumn
  } from 'typeorm'
  import { Order }   from './order.entity'
  import { Product } from '../products/product.entity'
  
  @Entity('order_items')
  export class OrderItem {
    @PrimaryGeneratedColumn('uuid')
    id: string
  
    @ManyToOne(() => Order, o => o.items, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'order_id' })
    order: Order
  
    @ManyToOne(() => Product, { eager: true, onDelete: 'SET NULL', nullable: true })
    @JoinColumn({ name: 'product_id' })
    product: Product
  
    @Column({ name: 'product_id', nullable: true })
    productId: string
  
    @Column({ default: 1 })
    quantity: number
  
    @Column({ type: 'bigint' })
    price: number
  }