import {
    Controller,
    Get,
    Post,
    Body,
    UseGuards,
    Param,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiHeader,
} from '@nestjs/swagger';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';
import { RoleType } from '../common/enums/role-type.enum';
import { User } from '../users/entities/user.entity';

@ApiTags('Applications')
@Controller('applications')
@UseGuards(ApiKeyGuard)
@ApiHeader({
    name: 'x-api-key',
    description: 'API Key para acceder a los endpoints',
    required: true,
})
export class ApplicationsController {
    constructor(private readonly applicationsService: ApplicationsService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.CODER)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Postularse a una vacante (Solo Coder)' })
    @ApiResponse({
        status: 201,
        description: 'Postulación creada exitosamente',
        schema: {
            example: {
                success: true,
                data: {
                    id: 'uuid',
                    user: { id: 'uuid', name: 'Juan Pérez', email: 'juan@example.com' },
                    vacancy: { id: 'uuid', title: 'Desarrollador Full Stack' },
                    appliedAt: '2024-01-05T12:00:00Z',
                    status: 'pending',
                },
                message: 'Postulación creada exitosamente',
            },
        },
    })
    @ApiResponse({ status: 400, description: 'Cupo completo o límite de postulaciones alcanzado' })
    @ApiResponse({ status: 409, description: 'Ya te has postulado a esta vacante' })
    create(@Body() createApplicationDto: CreateApplicationDto, @GetUser() user: User) {
        return this.applicationsService.create(createApplicationDto, user);
    }

    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar todas las postulaciones (Solo Admin/Gestor)' })
    @ApiResponse({ status: 200, description: 'Lista de postulaciones' })
    findAll() {
        return this.applicationsService.findAll();
    }

    @Get('my-applications')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Ver mis postulaciones (Usuario autenticado)' })
    @ApiResponse({ status: 200, description: 'Lista de mis postulaciones' })
    findMyApplications(@GetUser() user: User) {
        return this.applicationsService.findByUser(user.id);
    }

    @Get('vacancy/:vacancyId')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Listar postulaciones de una vacante (Solo Admin/Gestor)' })
    @ApiResponse({ status: 200, description: 'Lista de postulaciones de la vacante' })
    findByVacancy(@Param('vacancyId') vacancyId: string) {
        return this.applicationsService.findByVacancy(vacancyId);
    }
}
