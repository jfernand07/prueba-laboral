import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    CreateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Vacancy } from '../../vacancies/entities/vacancy.entity';

@Entity('applications')
export class Application {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => User, (user) => user.applications, { eager: true })
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Vacancy, (vacancy) => vacancy.applications, { eager: true })
    @JoinColumn({ name: 'vacancyId' })
    vacancy: Vacancy;

    @CreateDateColumn({ type: 'timestamp' })
    appliedAt: Date;

    @Column({ type: 'varchar', length: 50, default: 'pending' })
    status: string;
}
