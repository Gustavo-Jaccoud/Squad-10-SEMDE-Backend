import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FinancialDto } from './dtos/financial.dto';
import { FinancialUpdateDto } from './dtos/financial.update.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { randomUUID } from 'crypto';

@Injectable()
export class FinancialService {
    constructor(private readonly prismaService: PrismaService) { }

    async create(data: FinancialDto, userId: string) {
        const parliamentary = await this.findParliamentary(userId);
        await this.findFinancialCategory(data.financialCategoryId);

        return this.prismaService.financial.create({
            data: {
                ...data,
                id: randomUUID(),
                parliamentaryId: parliamentary.id,
                createdAt: new Date()
            }
        });
    }

    async getAll() {
        return this.prismaService.financial.findMany({
            include: {
                financialCategory: true,
                parliamentary: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            }
        });
    }

    async getById(id: string) {
        return this.findFinancial(id);
    }

    async update(id: string, data: FinancialUpdateDto) {
        await this.findFinancial(id);
        
        if (data.financialCategoryId) {
            await this.findFinancialCategory(data.financialCategoryId);
        }

        return this.prismaService.financial.update({
            where: { id },
            data: {
                ...data
            }
        });
    }

    async delete(id: string) {
        await this.findFinancial(id);
        return this.prismaService.financial.delete({
            where: { id }
        });
    }

    private async findParliamentary(userId: string) {
        const parliamentary = await this.prismaService.parliamentary.findUnique({
            where: { userId },
        });
        if (!parliamentary) {
            throw new NotFoundException('Parlamentar não encontrado para o usuário atual');
        }
        return parliamentary;
    }

    private async findFinancialCategory(categoryId: string) {
        try {
            const category = await this.prismaService.financialCategory.findUnique({
                where: { id: categoryId },
            });
            if (!category) {
                throw new NotFoundException('Categoria financeira não encontrada');
            }
            return category;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2023') {
                throw new BadRequestException('Formato de ID de categoria inválido');
            }
            throw error;
        }
    }

    private async findFinancial(id: string) {
        try {
            const financial = await this.prismaService.financial.findUnique({
                where: { id },
                include: {
                    financialCategory: true,
                    parliamentary: {
                        include: {
                            user: {
                                select: {
                                    name: true,
                                    email: true
                                }
                            }
                        }
                    }
                }
            });
            if (!financial) {
                throw new NotFoundException('Registro financeiro não encontrado');
            }
            return financial;
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2023') {
                throw new BadRequestException('Formato de ID inválido');
            }
            throw error;
        }
    }
}