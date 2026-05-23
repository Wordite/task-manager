import { Injectable, OnModuleInit } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

const defaultWorkTypes = [
  { name: 'Кладка перегородок', unit: 'м²' },
  { name: 'Монтаж опалубки', unit: 'м²' },
  { name: 'Заливка бетона', unit: 'м³' },
  { name: 'Армирование', unit: 'т' },
  { name: 'Штукатурка стен', unit: 'м²' },
  { name: 'Устройство стяжки пола', unit: 'м²' },
  { name: 'Монтаж кровли', unit: 'м²' },
  { name: 'Земляные работы', unit: 'м³' },
  { name: 'Демонтаж конструкций', unit: 'м³' },
  { name: 'Установка окон', unit: 'шт' },
]

@Injectable()
export class WorkTypeService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    await this.seed()
  }

  async findAll() {
    return this.prisma.workType.findMany({
      orderBy: { order: 'asc' },
    })
  }

  private async seed() {
    for (const [index, workType] of defaultWorkTypes.entries()) {
      await this.prisma.workType.upsert({
        where: { name: workType.name },
        update: { unit: workType.unit, order: index },
        create: { ...workType, order: index },
      })
    }
  }
}
