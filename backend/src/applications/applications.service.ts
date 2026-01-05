import {
    Injectable,
    BadRequestException,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './entities/application.entity';
import { User } from '../users/entities/user.entity';
import { Vacancy } from '../vacancies/entities/vacancy.entity';
import { CreateApplicationDto } from './dto/create-application.dto';

@Injectable()
export class ApplicationsService {
    constructor(
        @InjectRepository(Application)
        private applicationRepository: Repository<Application>,
        @InjectRepository(Vacancy)
        private vacancyRepository: Repository<Vacancy>,
    ) { }

    async create(createApplicationDto: CreateApplicationDto, user: User) {
        const { vacancyId } = createApplicationDto;

        // Check if vacancy exists and is active
        const vacancy = await this.vacancyRepository.findOne({
            where: { id: vacancyId },
            relations: ['applications'],
        });

        if (!vacancy) {
            throw new NotFoundException('Vacante no encontrada');
        }

        if (!vacancy.isActive) {
            throw new BadRequestException('La vacante no está activa');
        }

        // Business Rule 1: Check if user already applied to this vacancy
        const existingApplication = await this.applicationRepository.findOne({
            where: {
                user: { id: user.id },
                vacancy: { id: vacancyId },
            },
        });

        if (existingApplication) {
            throw new ConflictException('Ya te has postulado a esta vacante');
        }

        // Business Rule 2: Check if vacancy has available slots
        const currentApplicants = vacancy.applications?.length || 0;
        if (currentApplicants >= vacancy.maxApplicants) {
            throw new BadRequestException(
                'La vacante ha alcanzado el cupo máximo de aspirantes',
            );
        }

        // Business Rule 3: Check if user has less than 3 active applications
        const userActiveApplications = await this.applicationRepository
            .createQueryBuilder('application')
            .leftJoinAndSelect('application.vacancy', 'vacancy')
            .where('application.userId = :userId', { userId: user.id })
            .andWhere('vacancy.isActive = :isActive', { isActive: true })
            .getCount();

        if (userActiveApplications >= 3) {
            throw new BadRequestException(
                'No puedes postularte a más de 3 vacantes activas. Actualmente tienes ' +
                userActiveApplications +
                ' postulaciones activas.',
            );
        }

        // Create application
        const application = this.applicationRepository.create({
            user,
            vacancy,
        });

        return await this.applicationRepository.save(application);
    }

    async findAll() {
        return await this.applicationRepository.find({
            relations: ['user', 'vacancy'],
        });
    }

    async findByUser(userId: string) {
        return await this.applicationRepository.find({
            where: { user: { id: userId } },
            relations: ['vacancy', 'vacancy.technologies'],
        });
    }

    async findByVacancy(vacancyId: string) {
        return await this.applicationRepository.find({
            where: { vacancy: { id: vacancyId } },
            relations: ['user'],
        });
    }
}
