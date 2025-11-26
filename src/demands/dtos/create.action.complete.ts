import { ApiProperty } from "@nestjs/swagger";
import { Priority, Status } from "@prisma/client";
import { Type } from "class-transformer";
import { IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";


export class CreateActionCompleteDto {
    @ApiProperty()
    @IsString({ message: 'title must be a string' })
    @IsNotEmpty({ message: 'title must not be empty' })
    title: string;

    @ApiProperty()
    @IsString({ message: 'description must be a string' })
    @IsNotEmpty({ message: 'description must not be empty' })
    description: string;

    @ApiProperty()
    @Type(() => Date)
    @IsDate({ message: 'date must be a valid date' })
    date: Date;

    @ApiProperty()
    @IsEnum(Status, { message: 'status must be a valid Status value' })
    @IsOptional()
    status?: Status;

    @ApiProperty({ enum: Priority })
    @IsEnum(Priority, { message: 'priority must be a valid Priority value' })
    priority: Priority;

    @ApiProperty()
    @IsUUID('4', { each: true, message: 'categoryId must be a valid UUID' })
    categoryId: string;

    @ApiProperty()
    @IsString({ message: "Street must be a string" })
    street: string;

    @ApiProperty()
    @IsString({ message: "District must be a string" })
    district: string;

    @ApiProperty()
    @IsUUID("4", { message: "City must be a valid UUID" })
    cityId: string;

    @ApiProperty()
    @IsString({ message: "Number must be a string" })
    number: string;

    @ApiProperty()
    @Type(() => Number)
    @IsNumber({}, { message: "Latitude must be a number" })
    latitude: number;

    @ApiProperty()
    @Type(() => Number)
    @IsNumber({}, { message: "Longitude must be a number" })
    longitude: number;
}