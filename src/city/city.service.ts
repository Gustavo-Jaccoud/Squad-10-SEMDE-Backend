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
    async getByName(name: string) {
        try {
            const city = await this.prismaService.city.findMany({
                where: { name },
            });

            if (!city) {
                throw new NotFoundException('City not found');
            }

            return city;
        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2001'
            ) {
                // P2001: The record searched for in the where condition does not exist
                throw new NotFoundException('City not found');
            }

            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                // P2023: Inconsistent column data or invalid value for a field
                throw new BadRequestException('Invalid field format');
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
