import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { OrdersService, CreateOrderDto } from './orders.service'
import { JwtAuthGuard }  from '../common/guards/jwt-auth.guard'
import { CurrentUser }   from '../common/decorators/current-user.decorator'
import { User }          from '../users/user.entity'

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private svc: OrdersService) {}

  @Post()
  create(@CurrentUser() user: User, @Body() dto: CreateOrderDto) {
    return this.svc.create(user.id, dto)
  }

  @Get('my')
  getMyOrders(@CurrentUser() user: User) {
    return this.svc.findMyOrders(user.id)
  }

  @Get(':id')
  getOne(@CurrentUser() user: User, @Param('id') id: string) {
    return this.svc.findOne(id, user.id)
  }
}
