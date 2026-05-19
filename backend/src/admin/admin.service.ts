import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Product } from '../products/product.entity'
import { Order } from '../orders/order.entity'
import { User } from '../users/user.entity'
import { HousePlan } from '../plans/house-plan.entity'
import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator'

export class CreateProductDto {
  @IsString() name: string
  @IsString() description: string
  @IsNumber() price: number
  @IsString() category: string
  @IsString() imageUrl: string
  @IsOptional() @IsBoolean() inStock?: boolean
  @IsOptional() @IsString() styleId?: string
}

export class UpdateProductDto {
  @IsOptional() @IsString() name?: string
  @IsOptional() @IsString() description?: string
  @IsOptional() @IsNumber() price?: number
  @IsOptional() @IsString() category?: string
  @IsOptional() @IsString() imageUrl?: string
  @IsOptional() @IsBoolean() inStock?: boolean
}

export class UpdateOrderStatusDto {
  @IsString() status: string
}

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Product)   private productRepo: Repository<Product>,
    @InjectRepository(Order)     private orderRepo: Repository<Order>,
    @InjectRepository(User)      private userRepo: Repository<User>,
    @InjectRepository(HousePlan) private planRepo: Repository<HousePlan>,
  ) {}

  // ===== DASHBOARD =====
  async getDashboard() {
    const [totalUsers, totalOrders, totalProducts, pendingOrders] = await Promise.all([
      this.userRepo.count(),
      this.orderRepo.count(),
      this.productRepo.count(),
      this.orderRepo.count({ where: { status: 'pending' } }),
    ])

    const recentOrders = await this.orderRepo.find({
      order: { createdAt: 'DESC' },
      take: 5,
      relations: ['items', 'items.product'],
    })

    return { totalUsers, totalOrders, totalProducts, pendingOrders, recentOrders }
  }

  // ===== MAHSULOTLAR =====
  findAllProducts() {
    return this.productRepo.find({ order: { createdAt: 'DESC' } })
  }

  createProduct(dto: CreateProductDto) {
    const product = this.productRepo.create({ ...dto, isActive: true })
    return this.productRepo.save(product)
  }

  async updateProduct(id: string, dto: UpdateProductDto) {
    const product = await this.productRepo.findOne({ where: { id } })
    if (!product) throw new NotFoundException('Mahsulot topilmadi')
    Object.assign(product, dto)
    return this.productRepo.save(product)
  }

  async deleteProduct(id: string) {
    const product = await this.productRepo.findOne({ where: { id } })
    if (!product) throw new NotFoundException('Mahsulot topilmadi')
    await this.productRepo.remove(product)
    return { message: 'Mahsulot o\'chirildi' }
  }

  // ===== BUYURTMALAR =====
  findAllOrders() {
    return this.orderRepo.find({
      order: { createdAt: 'DESC' },
      relations: ['items', 'items.product', 'user'],
    })
  }

  async updateOrderStatus(id: string, dto: UpdateOrderStatusDto) {
    const order = await this.orderRepo.findOne({ where: { id } })
    if (!order) throw new NotFoundException('Buyurtma topilmadi')
    order.status = dto.status as any
    return this.orderRepo.save(order)
  }

  // ===== PLANLAR =====
  findAllPlans() {
    return this.planRepo.find({ order: { createdAt: 'DESC' } })
  }

  async deletePlan(id: string) {
    const plan = await this.planRepo.findOne({ where: { id } })
    if (!plan) throw new NotFoundException('Plan topilmadi')
    await this.planRepo.remove(plan)
    return { message: 'Plan o\'chirildi' }
  }

  // ===== FOYDALANUVCHILAR =====
  findAllUsers() {
    return this.userRepo.find({
      select: ['id', 'fullName', 'email', 'phone', 'role', 'isVerified', 'createdAt'],
      order: { createdAt: 'DESC' },
    })
  }

  async updateUserRole(id: string, role: string) {
    const user = await this.userRepo.findOne({ where: { id } })
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi')
    user.role = role
    return this.userRepo.save(user)
  }
}