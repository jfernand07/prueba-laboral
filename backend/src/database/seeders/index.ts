import { DataSource } from 'typeorm';
import { seedRoles } from './role.seeder';
import { seedUsers } from './user.seeder';

export async function runSeeders(dataSource: DataSource): Promise<void> {
    console.log('🌱 Iniciando seeders...\n');

    try {
        await seedRoles(dataSource);
        console.log('');
        await seedUsers(dataSource);
        console.log('\n✅ Seeders ejecutados exitosamente');
    } catch (error) {
        console.error('❌ Error ejecutando seeders:', error);
        throw error;
    }
}
