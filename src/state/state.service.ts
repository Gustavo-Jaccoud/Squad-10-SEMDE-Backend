import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';

@Injectable()
export class StateService {
    constructor(private prismaService: PrismaService) {}
    async create(data) {

        const state = await this.prismaService.states.create({
            data:{
                ...data,
                id: randomUUID(),
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        });

        return state;
    }
}
