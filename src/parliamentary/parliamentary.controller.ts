import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ParliamentaryService } from './parliamentary.service';
import { ParliamentaryDto } from './dtos/parliamentary.dto';
import { ApiResponse } from '../common/dtos/response.dto';

@Controller('parliamentary')
export class ParliamentaryController {
    constructor(private readonly parliamentaryService: ParliamentaryService) { }

    @Post()
    async createParliamentaryData(@Body() body: ParliamentaryDto) {
        return new ApiResponse(
            "Parliamentary created",
            await this.parliamentaryService.create(body),
            201
        );
    }

    @Get()
    async getAllParliamentaries() {
        return new ApiResponse(
            "Parliamentaries retrieved",
            await this.parliamentaryService.getAll()
        );
    }
    @Get(":id")
    async getParliamentaryById(@Param('id') id: string) {
        return new ApiResponse(
            "Parliamentary retrieved by ID",
            await this.parliamentaryService.getById(id)
        );
    }

    @Delete(":id")
    async deleteParliamentary(@Param('id') id: string) {
        await this.parliamentaryService.delete(id);
        return new ApiResponse(
            "Parliamentary deleted",
            [],
        );
    }

}
