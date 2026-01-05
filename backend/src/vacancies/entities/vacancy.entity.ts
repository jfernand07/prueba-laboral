import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToMany,
    JoinTable,
    OneToMany,
} from 'typeorm';
import { Modality } from '../../common/enums/modality.enum';
import { Technology } from '../../technologies/entities/technology.entity';
import { Application } from '../../applications/entities/application.entity';

@Entity('vacancies')
export class Vacancy {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text' })
    description: string;

    @ManyToMany(() => Technology, (technology) => technology.vacancies, {
        eager: true,
    })
    @JoinTable({
        name: 'vacancy_technologies',
        joinColumn: { name: 'vacancyId', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'technologyId', referencedColumnName: 'id' },
    })
    technologies: Technology[];

    @Column({ type: 'varchar', length: 100 })
    seniority: string;

    @Column({ type: 'text', nullable: true })
    softSkills: string;

    @Column({ type: 'varchar', length: 100 })
    location: string;

    @Column({
        type: 'enum',
        enum: Modality,
    })
    modality: Modality;

    @Column({ type: 'varchar', length: 100, nullable: true })
    salaryRange: string;

    @Column({ type: 'varchar', length: 255 })
    company: string;

    @Column({ type: 'int' })
    maxApplicants: number;

    @Column({ type: 'boolean', default: true })
    isActive: boolean;

    @OneToMany(() => Application, (application) => application.vacancy)
    applications: Application[];

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}
