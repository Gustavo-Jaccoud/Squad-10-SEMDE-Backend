import { ApiProperty } from '@nestjs/swagger';
import { FinancialType } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class FinancialUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsUUID('4', { message: 'financialCategoryId deve ser um UUID válido' })
    financialCategoryId?: string;

    @ApiProperty()
    @IsOptional()
    @IsString({ message: 'description deve ser uma string' })
    description?: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber({}, { message: 'value deve ser um número' })
    @Type(() => Number)
    value?: number;

    @ApiProperty()
    @IsOptional()
    @IsEnum(FinancialType, { message: 'type must be a valid FinancialType value' })
    type?: FinancialType;

    @ApiProperty()
    @IsOptional()
    @Type(() => Date)
    @IsDate({ message: 'date deve ser uma data válida' })
    date?: Date;
}