import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { ActionService } from './action.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { ApiResponse } from '../common/dtos/response.dto';
import { CreateActionDto } from './dtos/create.action.dto';

@Controller('action')
export class ActionController {
    constructor(private readonly actionService: ActionService) { }

    @Roles(Role.PARLIAMENTARY)
    @Post()
    async create(@Body() createActionDto: CreateActionDto, @Req() req) {
        if (!req.user) {
            throw new Error('User not found on request');
        }
        const action = await this.actionService.create(createActionDto, req.user.id);
        return new ApiResponse('Action created successfully', action, 201);
    }

    @Get()
    async getAll() {
        const actions = await this.actionService.getAll();
        return new ApiResponse('Actions retrieved successfully', actions);
    }

    @Get('cordinates')
    async getCordinates() {
        const cordinates = await this.actionService.getAllCoordinates();
        return new ApiResponse('Task coordinates retrieved successfully', cordinates);
    }

    @Get(':id')
    async getById(@Param('id') id: string) {
        const action = await this.actionService.getById(id);
        return new ApiResponse('Action retrieved successfully', action);
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() updateActionDto) {
        const action = await this.actionService.update(id, updateActionDto);
        return new ApiResponse('Action updated successfully', action);
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
        await this.actionService.delete(id);
        return new ApiResponse('Action deleted successfully', [], 204);
    }


}
