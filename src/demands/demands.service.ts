import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';
import { Action, Task } from '@prisma/client';
import { CreateActionCompleteDto } from './dtos/create.action.complete';
import { find } from 'rxjs';
import { AddressService } from '../address/address.service';
import { ActionService } from '../action/action.service';

@Injectable()
export class DemandsService {
    constructor(
        private readonly prismaService: PrismaService) { }

    async getAll(userId: string, userRole: string) {

        var tasks: Task[];
        var actions: Action[];

        if (userRole === 'ADVISOR') {
            const advisor = await this.findAdvisor(userId);
            tasks = await this.prismaService.task.findMany({
                where: {
                    advisorId: advisor.id,
                },
                include: {
                    categories: true,
                }
            });
            tasks = tasks.map(task => ({
                ...task,
                type: 'TASK'

            }));
            return { tasks };
        } else if (userRole === 'PARLIAMENTARY') {
            const parliamentary = await this.findParliamentary(userId);

            const advisorsId = parliamentary.advisors.map(advisor => advisor.id);

            tasks = await this.prismaService.task.findMany({
                where: {
                    advisorId: { in: advisorsId }
                },
                include: {
                    categories: true,
                }
            });
            tasks = tasks.map(task => ({
                ...task,
                type: 'TASK'

            }));
            actions = await this.prismaService.action.findMany({
                where: {
                    parliamentaryId: parliamentary.id,
                },
            });

            actions = actions.map(acttion => ({
                ...acttion,
                type: 'ACTION'

            }));

            return { tasks, actions };
        }

    }

    async createAction(createActionCompleteDto: CreateActionCompleteDto, userId: string) {
        try {
            return await this.prismaService.$transaction(async (tx) => {

                // Find parliamentary
                const parliamentary = await this.findParliamentary(userId);
                if (!parliamentary) {
                    throw new BadRequestException('Parliamentary not found.');
                }

                // Create address first
                const address = await tx.address.create({
                    data: {
                        street: createActionCompleteDto.street,
                        district: createActionCompleteDto.district,
                        cityId: createActionCompleteDto.cityId,
                        number: createActionCompleteDto.number,
                        latitude: createActionCompleteDto.latitude,
                        longitude: createActionCompleteDto.longitude,
                    },
                });

                // Create action
                const action = await tx.action.create({
                    data: {
                        title: createActionCompleteDto.title,
                        description: createActionCompleteDto.description,
                        date: createActionCompleteDto.date,
                        status: createActionCompleteDto.status,
                        priority: createActionCompleteDto.priority,
                        categoryId: createActionCompleteDto.categoryId,
                        parliamentaryId: parliamentary.id,
                        addressId: address.id,
                    },
                });

                return action;
            });

        } catch (error) {
            console.error('Error creating action:', error);

            // Prisma error (invalid input, FK constraint, unique constraint, etc.)
            if (error.code) {
                throw new BadRequestException(
                    "Failed to create action"
                );
            }

            // Unexpected error
            throw new InternalServerErrorException(
                'Unable to create the action at this time. Please try again later.'
            );
        }
    }

    async updateAction(id: string, updateActionDto: any) {

    private async findAdvisor(userId: string) {
        var advisor;
        try {
            advisor = await this.prismaService.advisor.findUnique({
                where: { userId: userId },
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
        if (!advisor) {
            throw new NotFoundException('advisor not found');
        };
        return advisor;
    }

    private async findParliamentary(userId: string) {
        var parliamentary;
        try {
            parliamentary = await this.prismaService.parliamentary.findUnique({
                where: { userId: userId },
                include: { advisors: true },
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
        if (!parliamentary) {
            throw new NotFoundException('parliamentary not found');
        };
        return parliamentary;
    }


}
