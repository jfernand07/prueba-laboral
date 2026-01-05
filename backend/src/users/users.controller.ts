import {
    Controller,
    Get,
    Patch,
    Body,
    UseGuards,
    Request,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiHeader,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';

@ApiTags('Users')
@Controller('users')
@UseGuards(ApiKeyGuard)
@ApiHeader({
    name: 'x-api-key',
    description: 'API Key para acceder a los endpoints',
    required: true,
})
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Obtener perfil del usuario autenticado' })
    @ApiResponse({ status: 200, description: 'Perfil del usuario' })
    getProfile(@Request() req) {
        return this.usersService.findOne(req.user.id);
    }

    @Patch('subscription')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Activar/Desactivar suscripción del coder' })
    @ApiResponse({ status: 200, description: 'Estado de suscripción actualizado' })
    toggleSubscription(@Request() req, @Body('isSubscribed') isSubscribed: boolean) {
        return this.usersService.toggleSubscription(req.user.id, isSubscribed);
    }
}
