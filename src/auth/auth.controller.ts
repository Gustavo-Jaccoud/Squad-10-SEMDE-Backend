import { Body, Controller, Get, Post, Request} from '@nestjs/common';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { AuthService } from './auth.service';
import { Role } from '@prisma/client';
import { Roles } from './decorators/roles.decorator';
import { ApiResponse } from 'src/common/dtos/response.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    async login(@Body() body:LoginDto) {
        return await this.authService.login(body);
    }

    @Roles(Role.ADMIN)
    @Post('register')
    async register(@Body() body:RegisterDto) {
        return new ApiResponse(
            'User registered successfully', 
            await this.authService.register(body),
            201
        );
    }

    @Roles(Role.ADMIN, Role.ADVISOR)
    @Get('me')
    async me(@Request() request) {
        return request.user;
    }
}
