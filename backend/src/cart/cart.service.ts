import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { CartItem } from './cart-item.entity'
import { Product }  from '../products/product.entity'

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem) private cartRepo: Repository<CartItem>,
    @InjectRepository(Product)  private productRepo: Repository<Product>,
  ) {}

  async getCart(userId: string) {
    const items = await this.cartRepo.find({ 
      where: { userId }, 
      relations: ['product'],  // ← shu kerak!
      order: { createdAt: 'ASC' } 
    })
  }

  async addItem(userId: string, productId: string, quantity = 1) {
    const product = await this.productRepo.findOne({ where: { id: productId } })
    if (!product) throw new NotFoundException('Mahsulot topilmadi')

    let item = await this.cartRepo.findOne({ where: { userId, productId } })
    if (item) {
      item.quantity += quantity
      return this.cartRepo.save(item)
    }
    item = this.cartRepo.create({ userId, productId, quantity })
    return this.cartRepo.save(item)
  }

  async updateQuantity(userId: string, itemId: string, quantity: number) {
    const item = await this.cartRepo.findOne({ where: { id: itemId, userId } })
    if (!item) throw new NotFoundException()
    if (quantity <= 0) return this.cartRepo.remove(item)
    item.quantity = quantity
    return this.cartRepo.save(item)
  }

  async removeItem(userId: string, itemId: string) {
    const item = await this.cartRepo.findOne({ where: { id: itemId, userId } })
    if (!item) throw new NotFoundException()
    return this.cartRepo.remove(item)
  }

  async clearCart(userId: string) {
    await this.cartRepo.delete({ userId })
    return { message: 'Savat tozalandi' }
  }
}
