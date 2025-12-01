import { Module } from '@nestjs/common';
import { ParliamentaryController } from './parliamentary.controller';
import { ParliamentaryService } from './parliamentary.service';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';

@Module({
  controllers: [ParliamentaryController],
  providers: [ParliamentaryService, PrismaService,AuthService]
})
export class ParliamentaryModule {}
