import { ApiProperty } from "@nestjs/swagger";
import { ParliamentaryType } from "@prisma/client";
import { Transform } from "class-transformer";
import { IsEmail, IsEnum, IsString, IsUUID, Length } from "class-validator";

export class creatParliamentaryDto {

    @ApiProperty()
    @IsString()
    name: string;

    @ApiProperty()
    @Transform(({ value }) => value.toLowerCase())
    @IsEmail()
    email: string;

    @ApiProperty()
    @IsString()
    password: string;
    
    @ApiProperty()
    @Transform(({ value }) => value.replace(/\D/g, ''))
    @IsString()
    @Length(11, 11, { message: 'CPF must have 11 digits' })
    cpf: string;

    @ApiProperty()
    @IsUUID("4", { message: "cityId must be a valid UUID" })
    cityId: string;

    @ApiProperty()
    @Transform(({ value }) => value.toUpperCase())
    @IsEnum(ParliamentaryType, { message: 'Type must be a valid value' })
    type: ParliamentaryType;

}