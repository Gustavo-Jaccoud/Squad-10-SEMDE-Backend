import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma/prisma.service';
import { APP_GUARD } from '@nestjs/core';
import { RolesGuard } from './auth/roles.guard';
import { AuthGuard } from './auth/auth.guard';
import { StateModule } from './state/state.module';

@Module({
  imports: [AuthModule, StateModule],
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
