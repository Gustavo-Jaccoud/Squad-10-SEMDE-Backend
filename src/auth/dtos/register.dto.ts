import { IsString, IsEmail, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { Role } from 'generated/prisma';

export class RegisterDto {
    @IsString()
    name: string;

    @Transform(({ value }) => value.toLowerCase())
    @IsEmail()
    email: string;
    @IsString()
    password: string;
    @Transform(({ value }) => value.toUpperCase())
    @IsEnum(Role, { message: 'Role must be a valid value' })
    role: Role;
}
