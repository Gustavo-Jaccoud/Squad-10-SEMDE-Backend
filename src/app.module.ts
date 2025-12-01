import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from './auth/roles.guard';
import { AuthGuard } from './auth/auth.guard';
import { StateModule } from './state/state.module';
import { CityModule } from './city/city.module';
import { ParliamentaryModule } from './parliamentary/parliamentary.module';
import { AdvisorModule } from './advisor/advisor.module';
import { AddressModule } from './address/address.module';
import { ContactModule } from './contact/contact.module';
import { CategoryModule } from './category/category.module';
import { TaskModule } from './task/task.module';
import { ActionModule } from './action/action.module';
import { AiModule } from './ai/ai.module';
import { FinancialCategoryModule } from './financial-category/financial-category.module';
import { FinancialModule } from './financial/financial.module';
import { DemandsModule } from './demands/demands.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [AuthModule, StateModule, CityModule, ParliamentaryModule, AdvisorModule, AddressModule, ContactModule, CategoryModule, TaskModule, ActionModule, AiModule, FinancialCategoryModule, FinancialModule, DemandsModule, UserModule],
  controllers: [],
  providers: [PrismaService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard, 
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard, // 2º guard: autorização
    },
  ],
})
export class AppModule {}
