import { IsString, IsEmail, IsEnum, Length } from 'class-validator';
import { Transform } from 'class-transformer';
import { Role } from '@prisma/client'; 

export class RegisterDto {
  @IsString()
  name: string;

  @Transform(({ value }) => value.toLowerCase())
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @Transform(({ value }) => value.replace(/\D/g, ''))
  @IsString()
  @Length(11, 11, { message: 'CPF must have 11 digits' })
  cpf: string;

  @Transform(({ value }) => value.toUpperCase())
  @IsEnum(Role, { message: 'Role must be a valid value' })
  role: Role;
}
