import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class FinancialCategoryUpdateDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  name?: string;
}
