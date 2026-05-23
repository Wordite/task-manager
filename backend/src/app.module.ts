import { Module } from '@nestjs/common'
import { PrismaModule } from './prisma/prisma.module'
import { WorkTypeModule } from './work-type/work-type.module'
import { JournalModule } from './journal/journal.module'

@Module({
  imports: [PrismaModule, WorkTypeModule, JournalModule],
})
export class AppModule {}
