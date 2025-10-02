import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AdvisorDto } from './dtos/advisor.dto';
import { randomUUID } from 'crypto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';

@Injectable()
export class AdvisorService {
    constructor(private readonly prismaService: PrismaService) { }

    async create(data: AdvisorDto) {

        await this.findUser(data.userId);

        await this.findParliamentary(data.parliamentaryId);

        return this.prismaService.advisor.create({
            data: {
                ...data,
                id: randomUUID(),
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        })
    }

    async getAll() {
        return await this.prismaService.advisor.findMany();
    }

    async getById(id: string) {
        return await this.findAdvisor(id);
    }

    async delete(id: string) {
        await this.findAdvisor(id);
        return await this.prismaService.advisor.delete({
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

        private async findAdvisor(advisorId: string) {
        var advisor;
        try {
            advisor = await this.prismaService.advisor.findUnique({
                where: { id: advisorId },
            });

        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid advisorId format');
            }
            throw error;
        }
        if (!advisor) {
            throw new NotFoundException('advisor not found');
        };
        return advisor;
    }
}
