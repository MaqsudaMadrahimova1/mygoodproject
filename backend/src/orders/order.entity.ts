import {
    Entity, PrimaryGeneratedColumn, Column,
    ManyToOne, OneToMany, JoinColumn,
    CreateDateColumn, UpdateDateColumn
  } from 'typeorm'
  import { User }      from '../users/user.entity'
  import { OrderItem } from './order-item.entity'
  
  export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  
  @Entity('orders')
  export class Order {
    @PrimaryGeneratedColumn('uuid')
    id: string
  
    @ManyToOne(() => User, u => u.orders, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id' })
    user: User
  
    @Column({ name: 'user_id' })
    userId: string
  
    @OneToMany(() => OrderItem, item => item.order, { cascade: true, eager: true })
    items: OrderItem[]
  
    @Column({ type: 'bigint' })
    total: number
  
    @Column({ default: 'pending' })
    status: OrderStatus
  
    @Column({ name: 'payment_method', default: 'cash' })
    paymentMethod: string
  
    @Column({ type: 'jsonb', name: 'delivery_address' })
    address: {
      fullName: string
      phone: string
      city: string
      district: string
      street: string
      apartment?: string
    }
  
    @Column({ type: 'text', nullable: true })
    notes: string
  
    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date
  
    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date
  }