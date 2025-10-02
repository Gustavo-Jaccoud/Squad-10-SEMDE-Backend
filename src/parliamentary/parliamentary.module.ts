import { Module } from '@nestjs/common';
import { ParliamentaryController } from './parliamentary.controller';
import { ParliamentaryService } from './parliamentary.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [ParliamentaryController],
  providers: [ParliamentaryService, PrismaService]
})
export class ParliamentaryModule {}
