import { Body, Controller, Post } from '@nestjs/common';
import { LoginDto } from './dtos/login.dto';
import { RegisterDto } from './dtos/register.dto';
import { AuthService } from './auth.service';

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
}
