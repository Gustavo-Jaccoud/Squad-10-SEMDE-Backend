import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ContactDto } from './dtos/contact.dto';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/binary';
import { randomUUID, UUID } from 'crypto';
import { ContactUpdateDto } from './dtos/contact.update.dto';
import { Role } from '@prisma/client';
import { CityController } from '../city/city.controller';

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

    async getDistricts(userId: string, role: Role) {
        var parliamentaryId;
        if (role === Role.ADVISOR) {
            const advisor = await this.findAdvisor(userId);
            parliamentaryId = advisor.parliamentaryId;
        }
        else if (role === Role.PARLIAMENTARY) {
            const parliamentary = await this.findParliamentary(userId);
            parliamentaryId = parliamentary.id;
        }
        else {
            return [];
        }
        const advisorContactsAdresses = await this.prismaService.contact.findMany({
            where: {
                advisor: {
                    parliamentaryId: parliamentaryId,
                },
            },
            select: {
                address: {
                    select: {
                        district: true,
                        city: {
                            select: {
                                name: true,
                                state: {
                                    select: {
                                        name: true,
                                    },
                                },
                            },
                        },
                    },
                },
            },
        });
        const groupedDistricts: any = {};
        for (const contact of advisorContactsAdresses) {
            const cityName = contact.address.city.name;
            const stateName = contact.address.city.state.name;
            const districtName = contact.address.district;

            const key = `${districtName}-${cityName}-${stateName}`;

            if (!groupedDistricts[key]) {
                groupedDistricts[key] = {
                    district: districtName,
                    city: cityName,
                    state: stateName,
                    count: 0,
                };
            }
            groupedDistricts[key].count += 1;
        }

        const amountDistricts = advisorContactsAdresses.length;
        const result = Object.values(groupedDistricts).map((i: any) => ({
            ...i,
            percentage: Number(((i.count / amountDistricts) * 100).toFixed(2)),
        }));
        return result;
    }

    async getById(contactId: string) {
        return this.findContact(contactId);
    }

    async update(contactId: string, data: ContactUpdateDto) {
        await this.findContact(contactId);
        if (data.addressId) {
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

    private async findParliamentary(userId: string) {
        var parliamentary;
        try {
            parliamentary = await this.prismaService.parliamentary.findUnique({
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
        if (!parliamentary) {
            throw new NotFoundException('parliamentary not found');
        };
        return parliamentary;
    }
}
