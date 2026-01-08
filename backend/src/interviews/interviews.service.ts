import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Interview } from './entities/interview.entity';
import { CreateInterviewDto } from './dto/create-interview.dto';
import { User } from '../users/entities/user.entity';

@Injectable()
export class InterviewsService {
    constructor(
        @InjectRepository(Interview)
        private readonly interviewRepository: Repository<Interview>,
    ) { }

    async create(createInterviewDto: CreateInterviewDto, user: User) {
        const interview = this.interviewRepository.create({
            ...createInterviewDto,
            createdBy: user,
        });
        return await this.interviewRepository.save(interview);
    }

    async findAll() {
        return await this.interviewRepository.find({
            relations: ['createdBy', 'subscribers'],
            order: { scheduledAt: 'ASC' },
        });
    }

    async findOne(id: string) {
        const interview = await this.interviewRepository.findOne({
            where: { id },
            relations: ['createdBy', 'subscribers'],
        });
        if (!interview) {
            throw new NotFoundException('Entrevista no encontrada');
        }
        return interview;
    }

    async subscribe(id: string, user: User) {
        const interview = await this.findOne(id);

        const isAlreadySubscribed = interview.subscribers.some(
            (subscriber) => subscriber.id === user.id
        );

        if (isAlreadySubscribed) {
            throw new ConflictException('Ya estás suscrito a esta entrevista');
        }

        interview.subscribers.push(user);
        return await this.interviewRepository.save(interview);
    }

    async remove(id: string) {
        const interview = await this.findOne(id);
        return await this.interviewRepository.remove(interview);
    }

    async findUserSubscriptions(userId: string) {
        return await this.interviewRepository.find({
            where: {
                subscribers: {
                    id: userId,
                },
            },
            relations: ['createdBy', 'subscribers'],
            order: { scheduledAt: 'ASC' },
        });
    }
}
