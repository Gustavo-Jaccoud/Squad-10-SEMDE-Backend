import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActionDto } from './dtos/create.action.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';
import { UpdateActionDto } from './dtos/update.action.dto';

@Injectable()
export class ActionService {
    constructor(private readonly prismaService: PrismaService) { }

    async create(createActionDto: CreateActionDto, userId: string) {
        const parliamentary = await this.findParliamentary(userId);

        const action = await this.prismaService.action.create({
            data: {
                ...createActionDto,
                parliamentaryId: parliamentary.id,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        });
        return action;
    }

    async getAll() {
        return this.prismaService.action.findMany();
    }

    async getById(id: string) {
        const action = await this.prismaService.action.findUnique({
            where: { id },
            include: {
                address: true,
                category: {
                    select: {
                        name: true,
            }
        }}
        });
        if (!action) {
            throw new NotFoundException(`Action with ID "${id}" not found`);
        }
        return action;
    }


    async update(id: string, updateActionDto: UpdateActionDto) {
        await this.findAction(id);

        return this.prismaService.action.update({
            where: { id },
            data: {
                ...updateActionDto,
                updatedAt: new Date(),
            },
        });
    }

    async delete(id: string) {
        await this.findAction(id);
        return this.prismaService.action.delete({ where: { id } });
    }

    async getAllCoordinates() {
        return this.prismaService.action.findMany({
            select: {
                id: true,
                title: true,
                date: true,
                status: true,
                address: {
                    select: {
                        latitude: true,
                        longitude: true,
                    },
                },
            },
        });
    }

    private async findParliamentary(userId: string) {
        const parliamentary = await this.prismaService.parliamentary.findUnique({
            where: { userId },
        });
        if (!parliamentary) {
            throw new NotFoundException('Parliamentary not found for the current user.');
        }

        return parliamentary;
    }

    private async findAction(id: string) {
        try {
            const action = await this.prismaService.action.findUnique({
                where: { id },
            });
            if (!action) {
                throw new NotFoundException(`Action with ID "${id}" not found`);
            }
            return action;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid action ID format.');
            }
            throw error;

        }
    }
}
