import { Module } from '@nestjs/common'
import { TypeOrmModule }      from '@nestjs/typeorm'
import { InteriorStyle }      from './interior-style.entity'
import { Recommendation }     from './recommendation.entity'
import { InteriorsService }   from './interiors.service'
import { InteriorsController } from './interiors.controller'

@Module({
  imports:     [TypeOrmModule.forFeature([InteriorStyle, Recommendation])],
  providers:   [InteriorsService],
  controllers: [InteriorsController],
})
export class InteriorsModule {}
