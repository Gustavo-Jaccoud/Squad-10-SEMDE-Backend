import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AdvisorService } from './advisor.service';
import { AdvisorDto } from './dtos/advisor.dto';
import { ApiResponse } from '../common/dtos/response.dto';

@Controller('advisor')
export class AdvisorController {
    constructor(private readonly advisorService: AdvisorService) { }

    @Post()
    async createAdvisor(@Body() body: AdvisorDto) {
        return new ApiResponse(
            'Advisor created successfully',
            await this.advisorService.create(body),
            201
        )
    }

    @Get()
    async getAllAdvisor() {
        return new ApiResponse(
            "Advisores retrieved",
            await this.advisorService.getAll()
        );
    }
    @Get(":id")
    async getById(@Param('id') id: string) {
        return new ApiResponse(
            "Advisor retrieved by ID",
            await this.advisorService.getById(id)
        );
    }

    @Delete(":id")
    async deleteAdvisor(@Param('id') id: string) {
        await this.advisorService.delete(id);
        return new ApiResponse(
            "Advisor deleted",
            [],
        );
    }
}
