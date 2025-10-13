import { ApiProperty } from "@nestjs/swagger";
import { EducationLevel } from "@prisma/client";
import { Type } from "class-transformer";
import { IsDate, IsEmail, IsEnum, IsPhoneNumber, IsString, IsUUID } from "class-validator";

export class ContactDto {
    @ApiProperty()
    @IsString({message: "name must be a string"})
    name: string;

    @ApiProperty()
    @IsEmail({}, { message: "email must be a valid email address" })
    email: string;

    @ApiProperty()
    @IsPhoneNumber("BR",{ message: "phone must be a valid phone number" })
    phone: string;

    @ApiProperty()
    @Type(() => Date)
    @IsDate({message: "dateofbirth must be a valid date"})
    dateOfBirth: Date;

    @ApiProperty()
    @IsEnum(EducationLevel, { message: 'education must be a valid value' })
    education: EducationLevel;
    
    @ApiProperty()
    @IsUUID("4", {message: "addressId must be a valid UUID"})
    addressId: string;
}