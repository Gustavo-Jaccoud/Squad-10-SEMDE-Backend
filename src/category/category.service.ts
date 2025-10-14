import {Injectable, NotFoundException, BadRequestException} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CategoryDto } from './dtos/category.dto';
import { Prisma } from '@prisma/client';
import { randomUUID } from 'crypto';
import { CategoryUpdateDto } from './dtos/category.update.dto';

@Injectable()
export class CategoryService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(data: CategoryDto) {

    const existingCategory = await this.prismaService.category.findUnique({
      where: { name: data.name },
    });
    if (existingCategory) {
      throw new BadRequestException('Category already exists');
    }

    return this.prismaService.category.create({
      data: {
        id: randomUUID(),
        ...data,
      },
    });
  }

  async getAll() {
    return this.prismaService.category.findMany();
  }

  async getById(id: string) {
    return this.findCategory(id);
  }

  async update(id: string, data: CategoryUpdateDto) {
    await this.findCategory(id);
    return this.prismaService.category.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });
  }

  async delete(id: string) {
    await this.findCategory(id);
    return this.prismaService.category.delete({
      where: { id },
    });
  }

  private async findCategory(id: string) {
    try {
      const category = await this.prismaService.category.findUnique({
        where: { id },
      });
      if (!category) {
        throw new NotFoundException('Category not found');
      }
      return category;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2023') {
        throw new BadRequestException('Invalid category ID format');
      }
      throw error;
    }
  }
}
