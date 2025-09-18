import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class StateDto {
    @ApiProperty()
    @IsString({message: "name must be a string"})
    name: string;

    @ApiProperty()
    @IsString({message: "uf must be a string"})
    uf: string;
}