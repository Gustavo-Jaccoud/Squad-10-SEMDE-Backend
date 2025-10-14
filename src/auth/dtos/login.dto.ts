import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsString, IsEmail} from 'class-validator';
export class LoginDto {
    @ApiProperty()
    @IsEmail()
    @Transform(({ value }) => value.toLowerCase())
    email: string;

    @ApiProperty()
    @IsString()
    password: string;
}