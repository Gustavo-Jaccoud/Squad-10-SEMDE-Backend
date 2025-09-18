import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, IsUUID } from "class-validator";

export class CityUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString({message: "name must be a string"})
    name?: string;
    
    @ApiProperty()
    @IsOptional()
    @IsUUID("4", {message: "stateId must be a valid UUID"})
    stateId?: string;
}