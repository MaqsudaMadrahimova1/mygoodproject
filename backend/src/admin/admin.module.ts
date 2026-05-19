import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AdminController } from './admin.controller'
import { AdminService } from './admin.service'
import { Product } from '../products/product.entity'
import { Order } from '../orders/order.entity'
import { User } from '../users/user.entity'
import { HousePlan } from '../plans/house-plan.entity'

@Module({
  imports: [TypeOrmModule.forFeature([Product, Order, User, HousePlan])],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}