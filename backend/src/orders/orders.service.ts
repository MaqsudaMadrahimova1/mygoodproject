import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Order }     from './order.entity'
import { OrderItem } from './order-item.entity'
import { Product }   from '../products/product.entity'
import { CartItem }  from '../cart/cart-item.entity'
import { IsString, IsArray, IsNumber, IsOptional, ValidateNested, Min } from 'class-validator'
import { Type } from 'class-transformer'

export class OrderItemDto {
  @IsString() productId: string
  @IsNumber() @Min(1) quantity: number
}

export class AddressDto {
  @IsString() fullName: string
  @IsString() phone: string
  @IsString() city: string
  @IsString() district: string
  @IsString() street: string
  @IsOptional() @IsString() apartment?: string
}

export class CreateOrderDto {
  @IsArray() @ValidateNested({ each: true }) @Type(() => OrderItemDto)
  items: OrderItemDto[]

  @ValidateNested() @Type(() => AddressDto)  // ← bu qo'shildi
  address: AddressDto

  @IsOptional() @IsString() paymentMethod?: string
  @IsOptional() @IsString() notes?: string
}

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)     private orderRepo: Repository<Order>,
    @InjectRepository(OrderItem) private itemRepo: Repository<OrderItem>,
    @InjectRepository(Product)   private productRepo: Repository<Product>,
    @InjectRepository(CartItem)  private cartRepo: Repository<CartItem>,
  ) {}

  async create(userId: string, dto: CreateOrderDto) {
    if (!dto.items?.length) throw new BadRequestException('Savat bo\'sh')

    const orderItems: OrderItem[] = []
    let total = 0

    for (const i of dto.items) {
      const product = await this.productRepo.findOne({ where: { id: i.productId } }) // 45-qator
      if (!product) throw new NotFoundException(`Mahsulot topilmadi: ${i.productId}`)
      if (!product.inStock) throw new BadRequestException(`${product.name} tugagan`)

      const item = this.itemRepo.create({
        productId: product.id,
        quantity: i.quantity,
        price: Number(product.price),
      })
      orderItems.push(item)
      total += Number(product.price) * i.quantity
    }

    const order = this.orderRepo.create({
      userId,
      items: orderItems,
      total,
      address: dto.address,
      paymentMethod: dto.paymentMethod || 'cash',
      notes: dto.notes,
    })

    const saved = await this.orderRepo.save(order)
    // Savatni tozalash
    await this.cartRepo.delete({ userId })
    return saved
  }

  findMyOrders(userId: string) {
    return this.orderRepo.find({ 
      where: { userId }, 
      relations: ['items', 'items.product'],  // ← kerak!
      order: { createdAt: 'DESC' } 
    })
  }

  async findOne(id: string, userId: string) {
    const order = await this.orderRepo.findOne({ where: { id, userId } })
    if (!order) throw new NotFoundException('Buyurtma topilmadi')
    return order
  }
}
