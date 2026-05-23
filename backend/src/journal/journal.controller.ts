import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common'
import { JournalService } from './journal.service'
import {
  CreateJournalEntryDto,
  UpdateJournalEntryDto,
  QueryJournalDto,
} from './dto'

@Controller('api/journal')
export class JournalController {
  constructor(private readonly journalService: JournalService) {}

  @Get()
  async findAll(@Query() query: QueryJournalDto) {
    return this.journalService.findAll(query)
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.journalService.findOne(id)
  }

  @Post()
  async create(@Body() data: CreateJournalEntryDto) {
    return this.journalService.create(data)
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: UpdateJournalEntryDto) {
    return this.journalService.update(id, data)
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.journalService.remove(id)
  }
}
