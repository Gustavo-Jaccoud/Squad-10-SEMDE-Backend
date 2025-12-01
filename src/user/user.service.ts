import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
    constructor(private readonly prismaService: PrismaService) {}

    async getAllUsers() {
        const users = await this.prismaService.user.findMany();

        const safeUsers = users.map(({ password, ...rest }) => rest);
        return safeUsers;
    }

}
