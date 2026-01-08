import { IsNotEmpty, IsString, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInterviewDto {
    @ApiProperty({ example: 'Entrevista General', description: 'Título de la entrevista' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'Discusión sobre habilidades blandas', description: 'Descripción' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: '2024-02-01T15:00:00Z', description: 'Fecha y hora' })
    @IsDateString()
    @IsNotEmpty()
    scheduledAt: Date;
}
