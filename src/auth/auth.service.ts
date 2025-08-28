import { ConflictException, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { UserResponseDto } from './dtos/user.response.dto';


@Injectable()
export class AuthService {
    constructor(private prismaService: PrismaService) {}

    async login(data:LoginDto) {
        return data;
        }
    
        
    async register(data:RegisterDto) {

        const userExists = await this.prismaService.users.findUnique({
            where: {
                email: data.email,
            },
        });  
        if (userExists) {
            throw new  ConflictException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await this.prismaService.users.create({
            data: {
                id: randomUUID(),
                email: data.email,
                password: hashedPassword,
                name: data.name,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        }); 


        return  {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt,
                } as UserResponseDto;

        }
}
