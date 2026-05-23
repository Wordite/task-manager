import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import type {
  CreateJournalEntryDto,
  UpdateJournalEntryDto,
  QueryJournalDto,
} from './dto'

@Injectable()
export class JournalService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: QueryJournalDto) {
    const { sort = 'desc', from, to, workTypeId } = query

    const dateFilter =
      from || to
        ? {
            date: {
              ...(from ? { gte: new Date(from) } : {}),
              ...(to ? { lte: new Date(to) } : {}),
            },
          }
        : {}

    return this.prisma.journalEntry.findMany({
      where: {
        ...dateFilter,
        ...(workTypeId ? { workTypeId } : {}),
      },
      orderBy: { date: sort },
      include: {
        workType: {
          select: { id: true, name: true, unit: true },
        },
      },
    })
  }

  async findOne(id: string) {
    const entry = await this.prisma.journalEntry.findUnique({
      where: { id },
      include: {
        workType: {
          select: { id: true, name: true, unit: true },
        },
      },
    })

    if (!entry) {
      throw new NotFoundException('Запись журнала не найдена')
    }

    return entry
  }

  async create(data: CreateJournalEntryDto) {
    await this.ensureWorkTypeExists(data.workTypeId)

    return this.prisma.journalEntry.create({
      data: {
        date: new Date(data.date),
        workTypeId: data.workTypeId,
        volume: data.volume,
        unit: data.unit,
        worker: data.worker,
      },
      include: {
        workType: {
          select: { id: true, name: true, unit: true },
        },
      },
    })
  }

  async update(id: string, data: UpdateJournalEntryDto) {
    await this.findOne(id)

    if (data.workTypeId) {
      await this.ensureWorkTypeExists(data.workTypeId)
    }

    return this.prisma.journalEntry.update({
      where: { id },
      data: {
        ...(data.date ? { date: new Date(data.date) } : {}),
        ...(data.workTypeId ? { workTypeId: data.workTypeId } : {}),
        ...(data.volume !== undefined ? { volume: data.volume } : {}),
        ...(data.unit ? { unit: data.unit } : {}),
        ...(data.worker ? { worker: data.worker } : {}),
      },
      include: {
        workType: {
          select: { id: true, name: true, unit: true },
        },
      },
    })
  }

  async remove(id: string) {
    await this.findOne(id)

    return this.prisma.journalEntry.delete({
      where: { id },
    })
  }

  private async ensureWorkTypeExists(workTypeId: string) {
    const workType = await this.prisma.workType.findUnique({
      where: { id: workTypeId },
    })

    if (!workType) {
      throw new BadRequestException('Указанный вид работ не найден')
    }
  }
}
