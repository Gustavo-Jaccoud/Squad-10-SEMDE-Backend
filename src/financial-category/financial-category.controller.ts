import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { FinancialCategoryService } from './financial-category.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { ApiResponse } from '../common/dtos/response.dto';
import { FinancialCategoryDto } from './dtos/financial-category.dto';
import { FinancialCategoryUpdateDto } from './dtos/financial-category.update.dto';

@Controller('financial-category')
export class FinancialCategoryController {
  constructor(private readonly service: FinancialCategoryService) {}

  @Roles(Role.ADMIN)
  @Post()
  async create(@Body() body: FinancialCategoryDto) {
    const res = await this.service.create(body);
    return new ApiResponse('Financial category created', res, 201);
  }

  @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
  @Get()
  async getAll() {
    const res = await this.service.getAll();
    return new ApiResponse('Financial categories retrieved', res);
  }

  @Roles(Role.ADMIN, Role.ADVISOR, Role.PARLIAMENTARY)
  @Get(':id')
  async getById(@Param('id') id: string) {
    const res = await this.service.getById(id);
    return new ApiResponse('Financial category retrieved', res);
  }

  @Roles(Role.ADMIN)
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: FinancialCategoryUpdateDto) {
    const res = await this.service.update(id, body);
    return new ApiResponse('Financial category updated', res);
  }

  @Roles(Role.ADMIN)
  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.service.delete(id);
    return new ApiResponse('Financial category deleted', [], 204);
  }
}
