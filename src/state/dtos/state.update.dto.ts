import { IsString, IsOptional } from "class-validator";

export class StateUpdateDto {
    @IsOptional()
    @IsString({ message: "name must be a string" })
    name?: string;

    @IsOptional()
    @IsString({ message: "uf must be a string" })
    uf?: string;
}
