import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class resetPasswordDto {
    @ApiProperty()
    @IsString()
    oldPassword: string;

    @ApiProperty()
    @IsString()
    newPassword: string;

    @ApiProperty()
    @IsString()
    confirmNewPassword: string;
}