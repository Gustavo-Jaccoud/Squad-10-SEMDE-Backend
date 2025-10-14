import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CategoryUpdateDto {
  @ApiProperty()
  @IsString()
  @IsOptional()
  name?: string;
}
