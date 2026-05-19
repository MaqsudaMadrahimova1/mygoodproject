import { Controller, Get, Param, Query } from '@nestjs/common'
import { ApiTags, ApiQuery } from '@nestjs/swagger'
import { ProductsService } from './products.service'

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private svc: ProductsService) {}

  @Get()
  @ApiQuery({ name: 'styleId',  required: false })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'search',   required: false })
  findAll(
    @Query('styleId')  styleId?: string,
    @Query('category') category?: string,
    @Query('search')   search?: string,
  ) {
    return this.svc.findAll({ styleId, category, search })
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id)
  }
}
