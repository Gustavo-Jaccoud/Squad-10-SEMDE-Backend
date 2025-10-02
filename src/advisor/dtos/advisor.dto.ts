import { ApiProperty } from "@nestjs/swagger";
import { Team } from "@prisma/client";
import { Transform } from "class-transformer";
import { IsEnum, IsUUID } from "class-validator";


export class AdvisorDto {

    @ApiProperty()
    @IsUUID("4", {message: "userId must be a valid UUID"})
    userId: string;

    @ApiProperty()
    @IsUUID("4", {message: "userId must be a valid UUID"})
    parliamentaryId: string;

    @ApiProperty()
    @Transform(({ value }) => value.toUpperCase())
    @IsEnum(Team, { message: 'Type must be a valid value' })
    team: Team;
}