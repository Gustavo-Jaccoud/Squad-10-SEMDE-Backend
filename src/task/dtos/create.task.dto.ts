import { ApiProperty } from '@nestjs/swagger';
import {IsString, IsNotEmpty, IsUUID, IsOptional, IsEnum, IsArray, IsDate,} from 'class-validator';
import { Priority, Status } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateTaskDto {
  @ApiProperty()
  @IsString({message: 'title must be a string'})
  @IsNotEmpty({ message: 'title must not be empty' })
  title: string;

  @ApiProperty()
  @IsString({message: 'description must be a string'})
  @IsNotEmpty({ message: 'description must not be empty' })
  description: string;

  @ApiProperty()
  @Type(() => Date)
  @IsDate({ message: 'date must be a valid date' })
  date: Date;

  @ApiProperty()
  @IsUUID('4', { message: 'contactId must be a valid UUID' })
  contactId: string;

  @ApiProperty()
  @IsEnum(Status, { message: 'status must be a valid Status value' })
  @IsOptional()
  status?: Status;

  @ApiProperty({ enum: Priority })
  @IsEnum(Priority, { message: 'priority must be a valid Priority value' })
  priority: Priority;

  @ApiProperty()
  @IsArray({ message: 'categoryIds must be an array' })
  @IsUUID('4', { each: true, message: 'each categoryId must be a valid UUID' })
  categoryIds: string[];
}
