import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    Query,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiHeader,
    ApiQuery,
} from '@nestjs/swagger';
import { VacanciesService } from './vacancies.service';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { UpdateVacancyDto } from './dto/update-vacancy.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { RoleType } from '../common/enums/role-type.enum';

@ApiTags('Vacancies')
@Controller('vacancies')
@UseGuards(ApiKeyGuard)
@ApiHeader({
    name: 'x-api-key',
    description: 'API Key para acceder a los endpoints',
    required: true,
})
export class VacanciesController {
    constructor(private readonly vacanciesService: VacanciesService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Crear una nueva vacante (Solo Admin/Gestor)' })
    @ApiResponse({ status: 201, description: 'Vacante creada exitosamente' })
    @ApiResponse({ status: 403, description: 'No tienes permisos para crear vacantes' })
    create(@Body() createVacancyDto: CreateVacancyDto) {
        return this.vacanciesService.create(createVacancyDto);
    }

    @Get()
    @ApiOperation({ summary: 'Listar todas las vacantes activas' })
    @ApiQuery({ name: 'technology', required: false, description: 'Filtrar por tecnología' })
    @ApiQuery({ name: 'seniority', required: false, description: 'Filtrar por seniority' })
    @ApiQuery({ name: 'modality', required: false, description: 'Filtrar por modalidad' })
    @ApiResponse({ status: 200, description: 'Lista de vacantes' })
    findAll(
        @Query('technology') technology?: string,
        @Query('seniority') seniority?: string,
        @Query('modality') modality?: string,
    ) {
        return this.vacanciesService.findAll(technology, seniority, modality);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Obtener una vacante por ID' })
    @ApiResponse({ status: 200, description: 'Vacante encontrada' })
    @ApiResponse({ status: 404, description: 'Vacante no encontrada' })
    findOne(@Param('id') id: string) {
        return this.vacanciesService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Actualizar una vacante (Solo Admin/Gestor)' })
    @ApiResponse({ status: 200, description: 'Vacante actualizada exitosamente' })
    @ApiResponse({ status: 403, description: 'No tienes permisos para actualizar vacantes' })
    @ApiResponse({ status: 404, description: 'Vacante no encontrada' })
    update(@Param('id') id: string, @Body() updateVacancyDto: UpdateVacancyDto) {
        return this.vacanciesService.update(id, updateVacancyDto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Eliminar una vacante (Admin/Gestor)' })
    @ApiResponse({ status: 200, description: 'Vacante eliminada exitosamente' })
    @ApiResponse({ status: 403, description: 'No tienes permisos para eliminar vacantes' })
    @ApiResponse({ status: 404, description: 'Vacante no encontrada' })
    remove(@Param('id') id: string) {
        return this.vacanciesService.remove(id);
    }

    @Patch(':id/toggle-active')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(RoleType.ADMIN, RoleType.GESTOR)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Activar/Desactivar una vacante (Solo Admin/Gestor)' })
    @ApiResponse({ status: 200, description: 'Estado de vacante actualizado' })
    @ApiResponse({ status: 403, description: 'No tienes permisos' })
    toggleActive(@Param('id') id: string, @Body('isActive') isActive: boolean) {
        return this.vacanciesService.toggleActive(id, isActive);
    }
}
