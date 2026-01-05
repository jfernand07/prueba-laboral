import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { RoleType } from '../../common/enums/role-type.enum';
import { User } from '../../users/entities/user.entity';

@Entity('roles')
export class Role {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({
        type: 'enum',
        enum: RoleType,
        unique: true,
    })
    name: RoleType;

    @Column({ type: 'text', nullable: true })
    description: string;

    @OneToMany(() => User, (user) => user.role)
    users: User[];
}
