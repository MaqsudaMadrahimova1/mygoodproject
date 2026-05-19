import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { HousePlan }      from './house-plan.entity'
import { PlansService }   from './plans.service'
import { PlansController } from './plans.controller'

@Module({
  imports:     [TypeOrmModule.forFeature([HousePlan])],
  providers:   [PlansService],
  controllers: [PlansController],
})
export class PlansModule {}
