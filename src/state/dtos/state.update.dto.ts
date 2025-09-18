import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional } from "class-validator";

export class StateUpdateDto {
    @ApiProperty()
    @IsOptional()
    @IsString({ message: "name must be a string" })
    name?: string;

    @ApiProperty()
    @IsOptional()
    @IsString({ message: "uf must be a string" })
    uf?: string;
}
