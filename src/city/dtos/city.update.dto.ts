import { IsOptional, IsString, IsUUID } from "class-validator";

export class CityUpdateDto {
    @IsOptional()
    @IsString({message: "name must be a string"})
    name?: string;
    
    @IsOptional()
    @IsUUID("4", {message: "stateId must be a valid UUID"})
    stateId?: string;
}