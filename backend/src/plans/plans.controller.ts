import { Controller, Get, Param, Query } from '@nestjs/common'
import { ApiTags } from '@nestjs/swagger'
import { PlansService } from './plans.service'

@ApiTags('Plans')
@Controller('plans')
export class PlansController {
  constructor(private plansService: PlansService) {}

  @Get()
  findAll(@Query('type') type?: string) {
    return this.plansService.findAll(type)
  }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.plansService.findOne(id) }
}
