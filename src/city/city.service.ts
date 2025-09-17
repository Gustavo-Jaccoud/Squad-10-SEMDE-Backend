import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { randomUUID } from 'crypto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CityService {
    constructor(private prismaService: PrismaService) { }

    async create(data) {
        const city = await this.prismaService.city.create({
            data: {
                ...data,
                id: randomUUID(),
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        });
        return city;
    }

    async getAll() {
        return await this.prismaService.city.findMany();
    }

    async getById(id: string) {
        try {
            const city = await this.prismaService.city.findUnique({
                where: { id },
            });
            if (!city) {
                throw new NotFoundException('city not found');
            }
            return city;
        }
        catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid ID format');
            }
            throw error;
        }
    }
    async update(id: string, data) {
        try {
            return await this.prismaService.city.update({
                where: { id },
                data: {
                    ...data,
                    updatedAt: new Date(),
                }
            });
        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('City not found');
            }
            throw error;
        }

    }
    async delete(id: string) {
        try {
            return await this.prismaService.city.delete({
                where: { id }
            });
        }
        catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('City not found');
            }
            throw error;
        }
    }
}
