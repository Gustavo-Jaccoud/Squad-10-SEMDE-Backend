import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import { RolesGuard } from './roles.guard';
import { Role } from 'generated/prisma';
import { Roles } from './decorators/roles.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    async login(@Body() body:LoginDto) {
        return await this.authService.login(body);
    }

    @Post('register')
    async register(@Body() body:RegisterDto) {
        return await this.authService.register(body);
    }

    @Roles(Role.ADMIN, Role.ADVISOR)
    @UseGuards(AuthGuard, RolesGuard)
    @Get('me')
    async me(@Request() request) {
        return request.user;
    }
}
