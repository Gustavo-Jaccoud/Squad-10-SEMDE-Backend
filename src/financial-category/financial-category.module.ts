import { Module } from '@nestjs/common';
import { FinancialCategoryService } from './financial-category.service';
import { FinancialCategoryController } from './financial-category.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [FinancialCategoryController],
  providers: [FinancialCategoryService],
})
export class FinancialCategoryModule {}
