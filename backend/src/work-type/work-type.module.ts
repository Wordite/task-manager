import { Module } from '@nestjs/common'
import { WorkTypeController } from './work-type.controller'
import { WorkTypeService } from './work-type.service'
import { PrismaModule } from '../prisma/prisma.module'

@Module({
  imports: [PrismaModule],
  controllers: [WorkTypeController],
  providers: [WorkTypeService],
})
export class WorkTypeModule {}
