import { IsString, IsUUID } from "class-validator";

export class CityDto {
    @IsString({message: "name must be a string"})
    name: string;
    @IsUUID("4", {message: "stateId must be a valid UUID"})
    stateId: string;
}