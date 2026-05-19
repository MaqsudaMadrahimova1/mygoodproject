import {
  Entity, PrimaryGeneratedColumn, Column,
  CreateDateColumn, UpdateDateColumn, OneToMany
} from 'typeorm'
import { Exclude } from 'class-transformer'
import { CartItem }  from '../cart/cart-item.entity'
import { Order }     from '../orders/order.entity'

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ unique: true })
  email: string

  @Column({ name: 'full_name' })
  fullName: string

  @Column({ nullable: true })
  phone: string

  @Column({ nullable: true })
  avatar: string

  @Column({ name: 'password_hash' })
  @Exclude()
  passwordHash: string

  @Column({ default: 'user' })
  role: string

  @Column({ name: 'refresh_token', nullable: true })
  @Exclude()
  refreshToken: string

  @Column({ default: false })
  isVerified: boolean;

  @Column({ nullable: true })
  verificationCode: string;

  @OneToMany(() => CartItem, ci => ci.user)
  cartItems: CartItem[]

  @OneToMany(() => Order, o => o.user)
  orders: Order[]

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date
}
