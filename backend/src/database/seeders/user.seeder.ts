import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../users/entities/user.entity';
import { Role } from '../../roles/entities/role.entity';
import { RoleType } from '../../common/enums/role-type.enum';

export async function seedUsers(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);
    const roleRepository = dataSource.getRepository(Role);

    // Get roles
    const adminRole = await roleRepository.findOne({
        where: { name: RoleType.ADMIN },
    });
    const gestorRole = await roleRepository.findOne({
        where: { name: RoleType.GESTOR },
    });

    if (!adminRole || !gestorRole) {
        console.error('❌ Roles no encontrados. Ejecuta el seeder de roles primero.');
        return;
    }

    const users = [
        {
            name: 'Admin Test',
            email: 'admin-test@riwi.io',
            password: await bcrypt.hash('Admin123!', 10),
            role: adminRole,
        },
        {
            name: 'Gestor Test',
            email: 'gestor-test@riwi.io',
            password: await bcrypt.hash('Gestor123!', 10),
            role: gestorRole,
        },
    ];

    for (const userData of users) {
        const existingUser = await userRepository.findOne({
            where: { email: userData.email },
        });

        if (!existingUser) {
            const user = userRepository.create(userData);
            await userRepository.save(user);
            console.log(`✅ Usuario creado: ${userData.email}`);
        } else {
            existingUser.password = userData.password;
            existingUser.role = userData.role;
            await userRepository.save(existingUser);
            console.log(`ℹ️  Usuario actualizado: ${userData.email}`);
        }
    }

    console.log('\n📋 Credenciales de prueba:');
    console.log('Admin: admin-test@riwi.io / Admin123!');
    console.log('Gestor: gestor-test@riwi.io / Gestor123!');
}
