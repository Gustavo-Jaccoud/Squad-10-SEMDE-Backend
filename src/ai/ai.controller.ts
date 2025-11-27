import { Controller, Get, Query, Req } from '@nestjs/common';
import { AiService } from './ai.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Roles(Role.PARLIAMENTARY)
  @Get('ask')
  async ask(@Query('q') q: string, @Req() req) {
    return this.aiService.ask(q, req.user.id);
  }
}
