import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto } from './dtos/create.task.dto';
import { UpdateTaskDto } from './dtos/update.task.dto';
import { Prisma } from '@prisma/client';
import { randomUUID, UUID } from 'crypto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';

@Injectable()
export class TaskService {
  constructor(private readonly prismaService: PrismaService) { }

  async create(createTaskDto: CreateTaskDto, userId: UUID) {
    const { categoryIds, ...taskData } = createTaskDto;

    const advisor = await this.findAdvisor(userId);

    await this.findContact(taskData.contactId);

    return this.prismaService.task.create({
      data: {
        id: randomUUID(),
        ...taskData,
        advisorId: advisor.id,
        categories: {
          connect: categoryIds.map((id) => ({ id })),
        },
      },
    });
  }

  async getAll() {
    return this.prismaService.task.findMany({
      include: {
        categories: true,
      }
    });
  }

  async getById(id: string) {
    const task = await this.prismaService.task.findUnique({
      where: { id },
      include: {
        advisor: true,
        contact: {
          include: {
            address: true,
          }
        },
        categories: true,
      },

    });

    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto) {
    const { categoryIds, ...taskData } = updateTaskDto;
    await this.findTask(id);

    const data: Prisma.TaskUpdateInput = {
      ...taskData,
      updatedAt: new Date(),
    };

    if (categoryIds) {
      data.categories = {
        set: categoryIds.map((categoryId) => ({ id: categoryId })),
      };
    }

    return this.prismaService.task.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    await this.findTask(id);
    return this.prismaService.task.delete({ where: { id } });
  }

  async getAllCoordinates() {
    return this.prismaService.task.findMany({
      select: {
        id: true,
        title: true,
        date: true,
        status: true,
        contact: {
          select: {
            address: {
              select: {
                latitude: true,
                longitude: true,
              },
            },
          },
        },
      },
    });
  }



  private async findTask(taskId: string) {
    var task;
    try {
      task = await this.prismaService.task.findUnique({
        where: { id: taskId },
      });

    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2023'
      ) {
        throw new BadRequestException('Invalid taskId format');
      }
      throw error;
    }
    if (!task) {
      throw new NotFoundException('task not found');
    };
    return task;
  }
  private async findAdvisor(userId: string) {
    const advisor = await this.prismaService.advisor.findUnique({
      where: { userId },
    });
    if (!advisor) {
      throw new NotFoundException('Advisor not found for the current user.');
    }
    return advisor;
  }
  private async findContact(contactId: string) {
    var contact;
    try {
      contact = await this.prismaService.contact.findUnique({
        where: { id: contactId },
      });

    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2023'
      ) {
        throw new BadRequestException('Invalid contactId format');
      }
      throw error;
    }
    if (!contact) {
      throw new NotFoundException('contact not found');
    };
    return contact;
  }

  private async findAddress(addressId: string) {
    var address;
    try {
      address = await this.prismaService.address.findUnique({
        where: { id: addressId },
      });

    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        error.code === 'P2023'
      ) {
        throw new BadRequestException('Invalid addressId format');
      }
      throw error;
    }
    if (!address) {
      throw new NotFoundException('address not found');
    };
    return address;
  }
}
