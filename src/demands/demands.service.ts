import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';
import { Action, Task } from '@prisma/client';
import { CreateActionCompleteDto } from './dtos/create.action.complete';
import { find } from 'rxjs';
import { AddressService } from '../address/address.service';
import { ActionService } from '../action/action.service';
import { UpdateActionCompleteDto } from './dtos/update.action.complete';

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

    async updateAction(updateActionDto: UpdateActionCompleteDto, userId: string, actionId: string) {
        try {
            return await this.prismaService.$transaction(async (tx) => {

                // Find parliamentary
                const parliamentary = await this.findParliamentary(userId);
                if (!parliamentary) {
                    throw new BadRequestException('Parliamentary not found.');
                }

                // Verify action exists and belongs to parliamentary
                const existingAction = await tx.action.findFirst({
                    where: {
                        id: actionId,
                        parliamentaryId: parliamentary.id,
                    },
                    include: {
                        address: true,
                    },
                });

                if (!existingAction) {
                    throw new NotFoundException('Action not found.');
                }

                // Update address if provided
                let addressId = existingAction.addressId;
                if (updateActionDto.street || updateActionDto.district || updateActionDto.cityId || updateActionDto.number || updateActionDto.latitude || updateActionDto.longitude) {
                    await tx.address.update({
                        where: { id: existingAction.addressId },
                        data: {
                            street: updateActionDto.street ?? existingAction.address.street,
                            district: updateActionDto.district ?? existingAction.address.district,
                            cityId: updateActionDto.cityId ?? existingAction.address.cityId,
                            number: updateActionDto.number ?? existingAction.address.number,
                            latitude: updateActionDto.latitude ?? existingAction.address.latitude,
                            longitude: updateActionDto.longitude ?? existingAction.address.longitude,
                        },
                    });
                }

                // Update action
                const action = await tx.action.update({
                    where: { id: actionId },
                    data: {
                        title: updateActionDto.title ?? existingAction.title,
                        description: updateActionDto.description ?? existingAction.description,
                        date: updateActionDto.date ?? existingAction.date,
                        status: updateActionDto.status ?? existingAction.status,
                        priority: updateActionDto.priority ?? existingAction.priority,
                        categoryId: updateActionDto.categoryId ?? existingAction.categoryId,
                    },
                });

                return action;
            });

        } catch (error) {
            console.error('Error updating action:', error);

            if (error instanceof NotFoundException || error instanceof BadRequestException) {
                throw error;
            }

            // Prisma error (invalid input, FK constraint, unique constraint, etc.)
            if (error.code) {
                throw new BadRequestException(
                    "Failed to update action"
                );
            }

            // Unexpected error
            throw new InternalServerErrorException(
                'Unable to update the action at this time. Please try again later.'
            );
        }
    }
    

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
