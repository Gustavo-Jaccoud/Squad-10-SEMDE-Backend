import { ApiProperty } from '@nestjs/swagger';
import { FinancialType } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNumber, IsString, IsUUID } from 'class-validator';

export class FinancialDto {
    @ApiProperty()
    @IsUUID('4', { message: 'financialCategoryId deve ser um UUID válido' })
    financialCategoryId: string;

    @ApiProperty()
    @IsString({ message: 'description deve ser uma string' })
    description: string;

    @ApiProperty()
    @IsNumber({}, { message: 'value deve ser um número' })
    @Type(() => Number)
    value: number;

    @ApiProperty()
    @IsEnum(FinancialType, { message: 'type must be a valid FinancialType value' })
    type: FinancialType;

    @ApiProperty()
    @Type(() => Date)
    @IsDate({ message: 'date deve ser uma data válida' })
    date: Date;
}