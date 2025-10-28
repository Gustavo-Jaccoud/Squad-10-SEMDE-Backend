import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { randomUUID } from 'crypto';
import { AddressDto } from './dtos/address.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';

@Injectable()
export class AddressService {
    constructor(private readonly prismaService: PrismaService) { }

    async create(data: AddressDto) {
        await this.findCity(data.cityId);
        return this.prismaService.address.create({
            data: {
                ...data,
                id: randomUUID(),
                createdAt: new Date(),
                updatedAt: new Date(),
            }
        })
    }

    async getAll() {
        return this.prismaService.address.findMany();
    }

    async getById(id: string) {
        return await this.findAddress(id);
    }

    async update(id: string, data: any) {
        await this.findAddress(id);
        if (data.cityId) {
            await this.findCity(data.cityId);
        }
        return this.prismaService.address.update({
            where: { id },
            data: {
                ...data,
                updatedAt: new Date(),
            }
        })
    }

    async delete(id: string) {
        await this.findAddress(id);
        await this.prismaService.address.delete({
            where: { id }
        });
    }
        private async findCity(cityId: string) {
        var city;
        try {
            city = await this.prismaService.city.findUnique({
                where: { id: cityId },
            });

        } catch (error) {
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === 'P2023'
            ) {
                throw new BadRequestException('Invalid cityId format');
            }
            throw error;
        }
        if (!city) {
            throw new NotFoundException('city not found');
        };
        return city;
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
            throw new NotFoundException('Address not found');
        };
        return address;
    }


}
