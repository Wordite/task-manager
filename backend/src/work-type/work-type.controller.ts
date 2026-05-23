import { Controller, Get } from '@nestjs/common'
import { WorkTypeService } from './work-type.service'

@Controller('api/work-types')
export class WorkTypeController {
  constructor(private readonly workTypeService: WorkTypeService) {}

  @Get()
  async findAll() {
    return this.workTypeService.findAll()
  }
}
