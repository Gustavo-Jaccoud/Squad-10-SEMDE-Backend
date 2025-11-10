import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { FinancialService } from './financial.service';
import { ApiResponse } from '../common/dtos/response.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';
import { FinancialDto } from './dtos/financial.dto';
import { FinancialUpdateDto } from './dtos/financial.update.dto';

@Controller('financial')
export class FinancialController {
    constructor(private readonly financialService: FinancialService) { }

    @Roles(Role.PARLIAMENTARY)
    @Post()
    async create(@Body() body: FinancialDto, @Req() req) {
        const userId = req.user.id;
        return new ApiResponse(
            'Registro financeiro criado com sucesso',
            await this.financialService.create(body, userId),
            201
        );
    }

    @Get()
    async getAll() {
        return new ApiResponse(
            'Registros financeiros recuperados',
            await this.financialService.getAll()
        );
    }

    @Get(':id')
    async getById(@Param('id') id: string) {
        return new ApiResponse(
            'Registro financeiro recuperado',
            await this.financialService.getById(id)
        );
    }

    @Roles(Role.PARLIAMENTARY)
    @Put(':id')
    async update(@Param('id') id: string, @Body() body: FinancialUpdateDto) {
        return new ApiResponse(
            'Registro financeiro atualizado',
            await this.financialService.update(id, body)
        );
    }

    @Roles(Role.PARLIAMENTARY)
    @Delete(':id')
    async delete(@Param('id') id: string) {
        await this.financialService.delete(id);
        return new ApiResponse(
            'Registro financeiro excluído',
            [],
            204
        );
    }
}