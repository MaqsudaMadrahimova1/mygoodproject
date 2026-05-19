import { Controller, Get, Param, Query } from '@nestjs/common'
import { ApiTags, ApiQuery } from '@nestjs/swagger'
import { InteriorsService } from './interiors.service'

@ApiTags('Interiors')
@Controller('interiors')
export class InteriorsController {
  constructor(private svc: InteriorsService) {}

  @Get()
  @ApiQuery({ name: 'planId', required: false })
  findAll(@Query('planId') planId?: string) {
    return this.svc.findAll(planId)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id)
  }
}
