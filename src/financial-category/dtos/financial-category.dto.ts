import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString } from 'class-validator';

export class FinancialCategoryDto {
  @ApiProperty()
  @IsString()
  @Transform(({ value }) =>
    value.replace(/\w\S*/g, (txt: string) =>
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    )
  )
  name: string;
}
