import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { Role } from '@prisma/client';
import { Roles } from '../auth/decorators/roles.decorator';
import { StateDto } from './dtos/state.dto';
import { StateService } from './state.service';
import { ApiResponse } from '../common/dtos/response.dto';
import { StateUpdateDto } from './dtos/state.update.dto';

@Controller('state')
export class StateController {
    constructor(private readonly stateService: StateService) {}

    
    @Roles(Role.ADMIN)
    @Post()
    async create(@Body() body: StateDto) {
        return new ApiResponse(
            "State created",
            await this.stateService.create(body),
            201
        );
    }
    
    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get()
    async getAll() {
        return new ApiResponse(
            "States retrieved",
            await this.stateService.getAll()
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get(":id")
    async getById(@Param('id') id: string) {
        return new ApiResponse(
            "State retrieved by ID",
             await this.stateService.getById(id)
        );
    }

    @Roles(Role.ADMIN)
    @Put(":id")
    async update(@Param('id') id: string, @Body() body: StateUpdateDto) {

        if(body.name === undefined && body.uf === undefined) {
            throw new BadRequestException("No data provided for update");
        }
        return new ApiResponse(
            "State updated",
            await this.stateService.update(id, body)
        );
    }
    
    @Roles(Role.ADMIN)
    @Delete(":id")
    async delete(@Param('id') id: string) {
        await this.stateService.delete(id);
        return new ApiResponse(
            "State deleted",
           [],
           204
        );
    }

}
