import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CityService } from './city.service';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { ApiResponse } from '../common/dtos/response.dto';
import { CityDto } from './dtos/city.dto';
import { CityUpdateDto } from './dtos/city.update.dto';

@Controller('city')
export class CityController {
    constructor(private readonly cityService: CityService) { }

    @Roles(Role.ADMIN)
    @Post()
    async create(@Body() body: CityDto) {
        return new ApiResponse(
            "City created",
            await this.cityService.create(body),
            201
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get()
    async getAll() {
        return new ApiResponse(
            "Citys retrieved",
            await this.cityService.getAll()
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get("name/:name")
    async getByName(@Param('name') name: string) {
        return new ApiResponse(
            "City retrieved by Name",
            await this.cityService.getByName(name)
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get(":id")
    async getById(@Param('id') id: string) {
        return new ApiResponse(
            "City retrieved by ID",
            await this.cityService.getById(id)
        );
    }

    @Roles(Role.ADMIN)
    @Put(":id")
    async update(@Param('id') id: string, @Body() body: CityUpdateDto) {

        if (body.name === undefined && body.stateId === undefined) {
            throw new BadRequestException("No data provided for update");
        }
        return new ApiResponse(
            "City updated",
            await this.cityService.update(id, body)
        );
    }

    @Roles(Role.ADMIN)
    @Delete(":id")
    async delete(@Param('id') id: string) {
        await this.cityService.delete(id);
        return new ApiResponse(
            "City deleted",
            [],
            204
        );
    }


}
