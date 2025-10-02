import { ApiProperty } from "@nestjs/swagger";
import { ParliamentaryType } from "@prisma/client";
import { Transform } from "class-transformer";
import { IsEnum, IsUUID } from "class-validator";

export class ParliamentaryDto {
 
    @ApiProperty()
    @IsUUID("4", {message: "userId must be a valid UUID"})
    userId: string;

    @ApiProperty()
    @IsUUID("4", {message: "cityId must be a valid UUID"})
    cityId: string;

    @ApiProperty()
    @Transform(({ value }) => value.toUpperCase())
    @IsEnum(ParliamentaryType, { message: 'Type must be a valid value' })
    type: ParliamentaryType;

}