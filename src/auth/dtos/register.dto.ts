import { IsString, IsEmail, IsEnum, Length } from 'class-validator';
import { Transform } from 'class-transformer';
import { Role } from '@prisma/client'; 
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty()
  @IsString()
  name: string;

  @ApiProperty()
  @Transform(({ value }) => value.toLowerCase())
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  password: string;

  @ApiProperty()
  @Transform(({ value }) => value.replace(/\D/g, ''))
  @IsString()
  @Length(11, 11, { message: 'CPF must have 11 digits' })
  cpf: string;

  @ApiProperty()
  @Transform(({ value }) => value.toUpperCase())
  @IsEnum(Role, { message: 'Role must be a valid value' })
  role: Role;
}
