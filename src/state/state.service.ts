import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class StateService {
    constructor(private prismaService: PrismaService) { }
    async create(data) {

        const state = await this.prismaService.state.create({
            data: {
                ...data,
                id: randomUUID(),
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        });

        return state;
    }
    async getAll() {
        return await this.prismaService.state.findMany();
    }
    async getById(id: string) {
        try {
            const state = await this.prismaService.state.findUnique({
                where: { id },
            });
            if (!state) {
                throw new NotFoundException('State not found');
            }
            return state;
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
            return await this.prismaService.state.update({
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
                throw new NotFoundException('State not found');
            }
            throw error;
        }

    }
    async delete(id: string) {
        try {
            return await this.prismaService.state.delete({
                where: { id }
            });
        }
        catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('State not found');
            }
            throw error;
        }
    }
}
