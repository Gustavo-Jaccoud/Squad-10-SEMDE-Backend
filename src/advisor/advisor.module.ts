import { Module } from '@nestjs/common';
import { AdvisorController } from './advisor.controller';
import { AdvisorService } from './advisor.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [AdvisorController],
  providers: [AdvisorService, PrismaService]
})
export class AdvisorModule {}
