import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { UserResponseDto } from './dtos/user.response.dto';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';


@Injectable()
export class AuthService {
    constructor(private prismaService: PrismaService, private jwtService: JwtService) {}

    async login(data:LoginDto) {
        const userExists = await this.prismaService.user.findUnique({
            where: {
                email: data.email,
            },
        });  
        if (!userExists) {
            throw new  UnauthorizedException('Invalid credentials');
        }
        const passwordMatch = await bcrypt.compare(data.password, userExists.password);

        if (!passwordMatch) {
            throw new  UnauthorizedException('Invalid credentials');
        }

        const acessToken = await this.jwtService.signAsync({ 
            id: userExists.id, 
            name: userExists.name,
            email: userExists.email,
            role: userExists.role});

        return {acessToken};
        }
    
        
    async register(data:RegisterDto) {

        const userExists = await this.prismaService.user.findFirst({
            where: {
                OR: [
                    { email: data.email },
                    { cpf: data.cpf }
                ]
            },
        }); 
        if (userExists) {
            throw new  ConflictException('User already exists');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await this.prismaService.user.create({
            data: {
                id: randomUUID(),
                email: data.email,
                password: hashedPassword,
                name: data.name,
                cpf: data.cpf,
                role: data.role,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        }); 


        return  {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    cpf: user.cpf,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt,
                } as UserResponseDto;

        }
}
