import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { CartService } from './cart.service'
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard'
import { CurrentUser } from '../common/decorators/current-user.decorator'
import { User } from '../users/user.entity'
import { IsString, IsNumber, IsOptional, Min } from 'class-validator'

class AddCartDto {
  @IsString() productId: string
  @IsOptional() @IsNumber() @Min(1) quantity?: number
}
class UpdateCartDto {
  @IsNumber() @Min(0) quantity: number
}

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private svc: CartService) {}

  @Get()
  getCart(@CurrentUser() user: User) {
    return this.svc.getCart(user.id)
  }

  @Post()
  addItem(@CurrentUser() user: User, @Body() dto: AddCartDto) {
    return this.svc.addItem(user.id, dto.productId, dto.quantity)
  }

  @Patch(':id')
  update(@CurrentUser() user: User, @Param('id') id: string, @Body() dto: UpdateCartDto) {
    return this.svc.updateQuantity(user.id, id, dto.quantity)
  }

  @Delete(':id')
  remove(@CurrentUser() user: User, @Param('id') id: string) {
    return this.svc.removeItem(user.id, id)
  }

  @Delete()
  clear(@CurrentUser() user: User) {
    return this.svc.clearCart(user.id)
  }
}
