import { IsString, IsNotEmpty, IsNumber, Min, IsDateString } from 'class-validator'

export class CreateJournalEntryDto {
  @IsDateString()
  date: string

  @IsString()
  @IsNotEmpty()
  workTypeId: string

  @IsNumber()
  @Min(0.01)
  volume: number

  @IsString()
  @IsNotEmpty()
  unit: string

  @IsString()
  @IsNotEmpty()
  worker: string
}
