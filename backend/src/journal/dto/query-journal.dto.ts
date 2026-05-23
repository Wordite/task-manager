import { IsOptional, IsString, IsIn, IsDateString } from 'class-validator'

export class QueryJournalDto {
  @IsOptional()
  @IsIn(['asc', 'desc'])
  sort?: 'asc' | 'desc'

  @IsOptional()
  @IsDateString()
  from?: string

  @IsOptional()
  @IsDateString()
  to?: string

  @IsOptional()
  @IsString()
  workTypeId?: string
}
