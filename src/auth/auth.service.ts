import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { UserResponseDto } from './dtos/user.response.dto';
import { JwtService } from '@nestjs/jwt';
import { resetPasswordDto } from './dtos/resetPassword.dto';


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
    async resetPassword(userid: string, resetPasswordDto: resetPasswordDto) {
        if (resetPasswordDto.newPassword !== resetPasswordDto.confirmNewPassword) {
            throw new UnauthorizedException('Passwords do not match');
        }
        
        const user = await this.prismaService.user.findUnique({
            where: {
                id: userid,
            },
        });
        if (!user) {
            throw new UnauthorizedException('User not found');
        }
        const passwordMatch = await bcrypt.compare(resetPasswordDto.oldPassword, user.password);

        if (!passwordMatch) {
            throw new UnauthorizedException('Old password is incorrect');
        }
        const hashedPassword = await bcrypt.hash(resetPasswordDto.newPassword, 10);
        await this.prismaService.user.update({
            where: {
                id: userid,
            },
            data: {
                password: hashedPassword,
                updatedAt: new Date(),
            },
        });
        return;

    }
}
