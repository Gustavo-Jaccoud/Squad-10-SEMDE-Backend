import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { PrismaService } from '../prisma/prisma.service';
import { ParliamentaryDto } from './dtos/parliamentary.dto';
import { Role } from '@prisma/client';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class ParliamentaryService {
    constructor(private readonly prismaService: PrismaService,
        private readonly authService: AuthService
    ) { }

    async create(parliamentaryDto: ParliamentaryDto) {

        const userData = {
            email: parliamentaryDto.email,
            name: parliamentaryDto.name,
            role: Role.PARLIAMENTARY,
            cpf: parliamentaryDto.cpf,
            password: parliamentaryDto.password,
        };
        const user = await this.authService.register(userData)

        await this.findCity(parliamentaryDto.cityId);

        const parliamentaryData = {
            userId: user.id,
            cityId: parliamentaryDto.cityId,
            type: parliamentaryDto.type,}

        try {
            const parliamentary = await this.prismaService.parliamentary.create({
                data: {
                    ...parliamentaryData,
                    id: randomUUID(),
                    createdAt: new Date(),
                    updatedAt: new Date(),
                }

            });
            return parliamentary;
        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2002'
            ) {
                throw new BadRequestException('Parliamentary with this userId already exists');
            }
        }


    }


    async getAll() {
        return await this.prismaService.parliamentary.findMany();
    }

    async getById(id: string) {
        return await this.findParliamentary(id);
    }

    async delete(id: string) {
        await this.findParliamentary(id);
        return await this.prismaService.parliamentary.delete({
            where: { id }
        });
    }

    private async findUser(userId: string) {
        var user;
        try {
            user = await this.prismaService.user.findUnique({
                where: { id: userId },
            });

        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid userId format');
            }
            throw error;
        }
        if (!user) {
            throw new NotFoundException('User not found');
        };
        return user;
    }

    private async findCity(cityId: string) {
        var city;
        try {
            city = await this.prismaService.city.findUnique({
                where: { id: cityId },
            });

        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid cityId format');
            }
            throw error;
        }
        if (!city) {
            throw new NotFoundException('city not found');
        };
        return city;
    }

    private async findParliamentary(parliamentaryId: string) {
        var parliamentary;
        try {
            parliamentary = await this.prismaService.parliamentary.findUnique({
                where: { id: parliamentaryId },
            });

        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid parliamentaryId format');
            }
            throw error;
        }
        if (!parliamentary) {
            throw new NotFoundException('parliamentary not found');
        };
        return parliamentary;
    }
}
