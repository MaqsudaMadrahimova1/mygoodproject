import { Module } from '@nestjs/common'
import { TypeOrmModule }    from '@nestjs/typeorm'
import { Order }            from './order.entity'
import { OrderItem }        from './order-item.entity'
import { Product }          from '../products/product.entity'
import { CartItem }         from '../cart/cart-item.entity'
import { OrdersService }    from './orders.service'
import { OrdersController } from './orders.controller'

@Module({
  imports:     [TypeOrmModule.forFeature([Order, OrderItem, Product, CartItem])],
  providers:   [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}
