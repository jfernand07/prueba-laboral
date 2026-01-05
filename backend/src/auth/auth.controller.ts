import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ApiKeyGuard } from './guards/api-key.guard';

@ApiTags('Authentication')
@Controller('auth')
@UseGuards(ApiKeyGuard)
@ApiHeader({
    name: 'x-api-key',
    description: 'API Key para acceder a los endpoints',
    required: true,
})
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    @ApiOperation({ summary: 'Registrar un nuevo usuario (rol: CODER por defecto)' })
    @ApiResponse({
        status: 201,
        description: 'Usuario registrado exitosamente',
        schema: {
            example: {
                success: true,
                data: {
                    access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                    user: {
                        id: 'uuid',
                        name: 'Juan Pérez',
                        email: 'juan@example.com',
                        role: 'coder',
                    },
                },
                message: 'Usuario registrado exitosamente',
            },
        },
    })
    @ApiResponse({ status: 409, description: 'El email ya está registrado' })
    async register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);
    }

    @Post('login')
    @ApiOperation({ summary: 'Iniciar sesión' })
    @ApiResponse({
        status: 200,
        description: 'Login exitoso',
        schema: {
            example: {
                success: true,
                data: {
                    access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                    user: {
                        id: 'uuid',
                        name: 'Juan Pérez',
                        email: 'juan@example.com',
                        role: 'coder',
                    },
                },
                message: 'Login exitoso',
            },
        },
    })
    @ApiResponse({ status: 401, description: 'Credenciales inválidas' })
    async login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }
}
