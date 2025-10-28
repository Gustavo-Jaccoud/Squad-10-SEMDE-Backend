import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsString, IsUUID, IsOptional } from "class-validator";

export class AddressUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString({message:"Street must be a string"})
    street?: string;

    @ApiProperty()
    @IsOptional()
    @IsString({message:"District must be a string"})
    district?: string;

    @ApiProperty()
    @IsOptional()
    @IsUUID("4",{message:"City must be a valid UUID"})
    cityId?: string;

    @ApiProperty()
    @IsOptional()
    @IsString({message:"Number must be a string"})
    number?: string;
    
    @ApiProperty()
    @IsOptional()
    @Type(() => Number)
    @IsNumber({},{message:"Latitude must be a number"})
    latitude?: number;

    @ApiProperty()
    @IsOptional()
    @Type(() => Number)
    @IsNumber({},{message:"Longitude must be a number"})
    longitude?: number;
}
