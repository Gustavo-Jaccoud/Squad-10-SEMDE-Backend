import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateActionDto } from './dtos/create.action.dto';

@Injectable()
export class ActionService {
    constructor(private readonly prismaService: PrismaService) {}

    async create(createActionDto: CreateActionDto, userId: string) {
        const parliamentary = await this.findParliamentary(userId);

        const action = await this.prismaService.action.create({
            data: {
                ...createActionDto,
                parliamentaryId: parliamentary.id,
            },
        });
       
    }

    async getAll() {
        return this.prismaService.action.findMany();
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
    
}
