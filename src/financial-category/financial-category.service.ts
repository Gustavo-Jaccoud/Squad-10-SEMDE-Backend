import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FinancialCategoryDto } from './dtos/financial-category.dto';
import { randomUUID } from 'crypto';
import { FinancialCategoryUpdateDto } from './dtos/financial-category.update.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class FinancialCategoryService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: FinancialCategoryDto) {
    const exists = await this.prismaService.financialCategory.findUnique({ where: { name: data.name } });
    if (exists) {
      throw new BadRequestException('Financial category already exists');
    }
    return this.prismaService.financialCategory.create({ data: { id: randomUUID(), ...data } });
  }

  async getAll() {
    return this.prismaService.financialCategory.findMany();
  }

  async getById(id: string) {
    return this.findFinancialCategory(id);
  }

  async update(id: string, data: FinancialCategoryUpdateDto) {
    await this.findFinancialCategory(id);
    return this.prismaService.financialCategory.update({ where: { id }, data: { ...data, updatedAt: new Date() } });
  }

  async delete(id: string) {
    await this.findFinancialCategory(id);
    return this.prismaService.financialCategory.delete({ where: { id } });
  }

  private async findFinancialCategory(id: string) {
    try {
      const item = await this.prismaService.financialCategory.findUnique({ where: { id } });
      if (!item) throw new NotFoundException('Financial category not found');
      return item;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2023') {
        throw new BadRequestException('Invalid financial category ID format');
      }
      throw error;
    }
  }
}
