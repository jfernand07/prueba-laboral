import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Delete,
    UseGuards,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiHeader,
} from '@nestjs/swagger';
import { InterviewsService } from './interviews.service';
import { CreateInterviewDto } from './dto/create-interview.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { RoleType } from '../common/enums/role-type.enum';
import { User } from '../users/entities/user.entity';

@ApiTags('Interviews')
@Controller('interviews')
@UseGuards(ApiKeyGuard)
@ApiHeader({
    name: 'x-api-key',
    description: 'API Key para acceder a los endpoints',
    required: true,
})
export class InterviewsController {
    constructor(private readonly interviewsService: InterviewsService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Crear una entrevista (Solo Admin/Gestor)' })
    @ApiResponse({ status: 201, description: 'Entrevista creada exitosamente' })
    @ApiResponse({ status: 403, description: 'No tienes permisos para crear entrevistas' })
    create(@Body() createInterviewDto: CreateInterviewDto, @GetUser() user: User) {
        return this.interviewsService.create(createInterviewDto, user);
    }

    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR, RoleType.CODER)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar entrevistas (Admin, Gestor, Coder)' })
    @ApiResponse({ status: 200, description: 'Lista de entrevistas' })
    findAll() {
        return this.interviewsService.findAll();
    }

    @Get('my-subscriptions')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.CODER)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Obtener mis entrevistas suscritas (Solo Coder)' })
    @ApiResponse({ status: 200, description: 'Lista de entrevistas suscritas' })
    findMySubscriptions(@GetUser() user: User) {
        return this.interviewsService.findUserSubscriptions(user.id);
    }

    @Get(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR, RoleType.CODER)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Obtener entrevista por ID' })
    @ApiResponse({ status: 200, description: 'Entrevista encontrada' })
    @ApiResponse({ status: 404, description: 'Entrevista no encontrada' })
    findOne(@Param('id') id: string) {
        return this.interviewsService.findOne(id);
    }

    @Post(':id/subscribe')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.CODER)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Suscribirse a una entrevista (Solo Coder)' })
    @ApiResponse({ status: 200, description: 'Suscripción exitosa' })
    @ApiResponse({ status: 409, description: 'Ya estás suscrito' })
    @ApiResponse({ status: 403, description: 'No tienes permisos para suscribirte' })
    subscribe(@Param('id') id: string, @GetUser() user: User) {
        return this.interviewsService.subscribe(id, user);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Eliminar entrevista (Admin/Gestor)' })
    @ApiResponse({ status: 200, description: 'Entrevista eliminada' })
    @ApiResponse({ status: 403, description: 'No tienes permisos para eliminar' })
    remove(@Param('id') id: string) {
        return this.interviewsService.remove(id);
    }
}
