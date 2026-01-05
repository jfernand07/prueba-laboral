import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vacancy } from './entities/vacancy.entity';
import { Technology } from '../technologies/entities/technology.entity';
import { VacanciesService } from './vacancies.service';
import { VacanciesController } from './vacancies.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Vacancy, Technology])],
    exports: [TypeOrmModule],
    providers: [VacanciesService],
    controllers: [VacanciesController],
})
export class VacanciesModule { }
