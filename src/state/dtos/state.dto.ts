import { IsString } from "class-validator";

export class StateDto {
    @IsString({message: "name must be a string"})
    name: string;
    @IsString({message: "uf must be a string"})
    uf: string;
}