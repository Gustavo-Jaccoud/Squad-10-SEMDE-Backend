import { Body, Controller, Get, Post, Put, Req, Param } from '@nestjs/common';
import { DemandsService } from './demands.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { ApiResponse } from '../common/dtos/response.dto';
import { CreateActionDto } from '../action/dtos/create.action.dto';
import { CreateActionCompleteDto } from './dtos/create.action.complete';
import { UpdateActionCompleteDto } from './dtos/update.action.complete';
import { Role } from '@prisma/client';

@Controller('demands')
export class DemandsController {
    constructor(private readonly demandsService: DemandsService) {}

    @Roles('ADVISOR', 'PARLIAMENTARY')
    @Get()
    async getAll(@Req() req) {
        return new ApiResponse(
            "Demands retrieved",
            await this.demandsService.getAll(req.user.id, req.user.role),
        );
    }

    @Roles(Role.PARLIAMENTARY)
    @Post('action')
    async createAction(@Body() createActionCompleteDto:CreateActionCompleteDto, @Req() req) {
        return new ApiResponse(
            "Action created",
            await this.demandsService.createAction(createActionCompleteDto, req.user.id),
        );
    }

    @Roles(Role.PARLIAMENTARY)
    @Put('action/:id')
    async updateAction(@Param('id') actionId: string, @Body() updateActionCompleteDto: UpdateActionCompleteDto, @Req() req) {
        return new ApiResponse(
            "Action updated",
            await this.demandsService.updateAction(updateActionCompleteDto, req.user.id, actionId),
        );
    }
}
