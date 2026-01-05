import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Vacancy } from './entities/vacancy.entity';
import { Technology } from '../technologies/entities/technology.entity';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { UpdateVacancyDto } from './dto/update-vacancy.dto';

@Injectable()
export class VacanciesService {
    constructor(
        @InjectRepository(Vacancy)
        private vacancyRepository: Repository<Vacancy>,
        @InjectRepository(Technology)
        private technologyRepository: Repository<Technology>,
    ) { }

    async create(createVacancyDto: CreateVacancyDto) {
        const { technologies, ...vacancyData } = createVacancyDto;

        // Find or create technologies
        const technologyEntities = await Promise.all(
            technologies.map(async (techName) => {
                let tech = await this.technologyRepository.findOne({
                    where: { name: techName },
                });
                if (!tech) {
                    tech = this.technologyRepository.create({ name: techName });
                    await this.technologyRepository.save(tech);
                }
                return tech;
            }),
        );

        const vacancy = this.vacancyRepository.create({
            ...vacancyData,
            technologies: technologyEntities,
        });

        return await this.vacancyRepository.save(vacancy);
    }

    async findAll(technology?: string, seniority?: string, modality?: string) {
        const query = this.vacancyRepository
            .createQueryBuilder('vacancy')
            .leftJoinAndSelect('vacancy.technologies', 'technology')
            .leftJoinAndSelect('vacancy.applications', 'application')
            .where('vacancy.isActive = :isActive', { isActive: true });

        if (technology) {
            query.andWhere('technology.name = :technology', { technology });
        }

        if (seniority) {
            query.andWhere('vacancy.seniority = :seniority', { seniority });
        }

        if (modality) {
            query.andWhere('vacancy.modality = :modality', { modality });
        }

        return await query.getMany();
    }

    async findOne(id: string) {
        const vacancy = await this.vacancyRepository.findOne({
            where: { id },
            relations: ['technologies', 'applications'],
        });

        if (!vacancy) {
            throw new NotFoundException(`Vacante con ID ${id} no encontrada`);
        }

        return vacancy;
    }

    async update(id: string, updateVacancyDto: UpdateVacancyDto) {
        const vacancy = await this.findOne(id);
        const { technologies, ...vacancyData } = updateVacancyDto;

        if (technologies) {
            const technologyEntities = await Promise.all(
                technologies.map(async (techName) => {
                    let tech = await this.technologyRepository.findOne({
                        where: { name: techName },
                    });
                    if (!tech) {
                        tech = this.technologyRepository.create({ name: techName });
                        await this.technologyRepository.save(tech);
                    }
                    return tech;
                }),
            );
            vacancy.technologies = technologyEntities;
        }

        Object.assign(vacancy, vacancyData);
        return await this.vacancyRepository.save(vacancy);
    }

    async remove(id: string) {
        const vacancy = await this.findOne(id);
        await this.vacancyRepository.remove(vacancy);
        return { message: 'Vacante eliminada exitosamente' };
    }

    async toggleActive(id: string, isActive: boolean) {
        const vacancy = await this.findOne(id);
        vacancy.isActive = isActive;
        return await this.vacancyRepository.save(vacancy);
    }

    async hasAvailableSlots(vacancyId: string): Promise<boolean> {
        const vacancy = await this.findOne(vacancyId);
        const currentApplicants = vacancy.applications?.length || 0;
        return currentApplicants < vacancy.maxApplicants;
    }
}
