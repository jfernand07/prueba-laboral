import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { DataSource } from 'typeorm';
import { runSeeders } from './seeders';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const dataSource = app.get(DataSource);

    await runSeeders(dataSource);

    await app.close();
    process.exit(0);
}

bootstrap().catch((error) => {
    console.error('Error en seeder:', error);
    process.exit(1);
});
