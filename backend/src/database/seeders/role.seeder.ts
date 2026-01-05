import { DataSource } from 'typeorm';
import { Role } from '../../roles/entities/role.entity';
import { RoleType } from '../../common/enums/role-type.enum';

export async function seedRoles(dataSource: DataSource): Promise<void> {
    const roleRepository = dataSource.getRepository(Role);

    const roles = [
        {
            name: RoleType.ADMIN,
            description: 'Administrador con acceso total al sistema',
        },
        {
            name: RoleType.GESTOR,
            description: 'Gestor de empleabilidad que puede crear y gestionar vacantes',
        },
        {
            name: RoleType.CODER,
            description: 'Coder que puede postularse a vacantes',
        },
    ];

    for (const roleData of roles) {
        const existingRole = await roleRepository.findOne({
            where: { name: roleData.name },
        });

        if (!existingRole) {
            const role = roleRepository.create(roleData);
            await roleRepository.save(role);
            console.log(`✅ Rol creado: ${roleData.name}`);
        } else {
            console.log(`ℹ️  Rol ya existe: ${roleData.name}`);
        }
    }
}
