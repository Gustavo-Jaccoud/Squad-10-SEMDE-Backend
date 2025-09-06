import { Body, Controller, Post } from '@nestjs/common';
import { Role } from 'generated/prisma';
import { Roles } from '../auth/decorators/roles.decorator';
import { StateDto } from './dtos/state.dto';
import { StateService } from './state.service';
import { ApiResponse } from '../common/dtos/response.dto';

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
}
