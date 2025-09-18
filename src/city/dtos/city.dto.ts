import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsUUID } from "class-validator";

export class CityDto {
    @ApiProperty()
    @IsString({message: "name must be a string"})
    name: string;

    @ApiProperty()
    @IsUUID("4", {message: "stateId must be a valid UUID"})
    stateId: string;
}