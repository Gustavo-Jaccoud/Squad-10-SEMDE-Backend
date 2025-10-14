import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { ApiResponse } from '../common/dtos/response.dto';
import { CategoryService } from './category.service';
import { CategoryDto } from './dtos/category.dto';
import { CategoryUpdateDto } from './dtos/category.update.dto';

@Controller('category')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) { }

    @Roles(Role.ADMIN)
    @Post()
    async create(@Body() body: CategoryDto) {
        return new ApiResponse(
            "Category created",
            await this.categoryService.create(body),
            201
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get()
    async getAll() {
        return new ApiResponse(
            "Categories retrieved",
            await this.categoryService.getAll()
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
    @Get(":id")
    async getById(@Param('id') id: string) {
        return new ApiResponse(
            "Category retrieved by ID",
            await this.categoryService.getById(id)
        );
    }

    @Roles(Role.ADMIN)
    @Put(":id")
    async update(@Param('id') id: string, @Body() body: CategoryUpdateDto) {

        if (body.name === undefined ) {
            throw new BadRequestException("No data provided for update");
        }
        return new ApiResponse(
            "Category updated",
            await this.categoryService.update(id, body)
        );
    }

    @Roles(Role.ADMIN)
    @Delete(":id")
    async delete(@Param('id') id: string) {
        await this.categoryService.delete(id);
        return new ApiResponse(
            "Category deleted",
            [],
            204
        );
    }


}
