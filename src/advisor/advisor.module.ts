import { Module } from '@nestjs/common';
import { AdvisorController } from './advisor.controller';
import { AdvisorService } from './advisor.service';
import { PrismaService } from '../prisma/prisma.service';
import { AuthService } from '../auth/auth.service';

@Module({
  controllers: [AdvisorController],
  providers: [AdvisorService, PrismaService, AuthService]
})
export class AdvisorModule {}
