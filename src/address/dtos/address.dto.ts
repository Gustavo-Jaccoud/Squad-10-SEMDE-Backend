import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsString, IsUUID } from "class-validator";

export class AddressDto {
    @ApiProperty()
    @IsString({message:"Street must be a string"})
    street: string;

    @ApiProperty()
    @IsString({message:"District must be a string"})
    district: string;

    @ApiProperty()
    @IsUUID("4",{message:"City must be a valid UUID"})
    cityId: string;

    @ApiProperty()
    @IsString({message:"Number must be a string"})
    number: string;
    
    @ApiProperty()
    @Type(() => Number)
    @IsNumber({},{message:"Latitude must be a number"})
    latitude: number;

    @ApiProperty()
    @Type(() => Number)
    @IsNumber({},{message:"Longitude must be a number"})
    longitude: number;



}