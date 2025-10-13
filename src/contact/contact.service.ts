import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ContactDto } from './dtos/contact.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';
import { randomUUID, UUID } from 'crypto';
import { ContactUpdateDto } from './dtos/contact.update.dto';

@Injectable()
export class ContactService {
    constructor(private readonly prismaService: PrismaService) { }

    async create(data: ContactDto, userId: UUID) {
        await this.findAddress(data.addressId);
        const advisor = await this.findAdvisor(userId);

        return this.prismaService.contact.create({
            data: {
                ...data,
                id: randomUUID(),
                advisorId: advisor.id,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        })
    }

    async getAll() {
        return this.prismaService.contact.findMany()
    }

    async getById(contactId: string) {
        return this.findContact(contactId);
    }

    async update(contactId: string, data: ContactUpdateDto) {
        await this.findContact(contactId);
        if (data.addressId){
            await this.findAddress(data.addressId);
        }
        return this.prismaService.contact.update({
            where: { id: contactId },
            data: {
                ...data,
                updatedAt: new Date() 
            }
        })
    }
    async delete(contactId: string) {
        await this.findContact(contactId);
        return this.prismaService.contact.delete({
            where: { id: contactId }
        })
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
}
