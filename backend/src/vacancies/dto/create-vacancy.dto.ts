import {
    IsString,
    IsNotEmpty,
    IsArray,
    IsEnum,
    IsInt,
    IsOptional,
    Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Modality } from '../../common/enums/modality.enum';

export class CreateVacancyDto {
    @ApiProperty({ example: 'Desarrollador Full Stack' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'Buscamos desarrollador con experiencia en NestJS y React' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: ['NestJS', 'React', 'PostgreSQL'] })
    @IsArray()
    @IsString({ each: true })
    @IsNotEmpty()
    technologies: string[];

    @ApiProperty({ example: 'Semi-Senior' })
    @IsString()
    @IsNotEmpty()
    seniority: string;

    @ApiProperty({ example: 'Trabajo en equipo, comunicación efectiva', required: false })
    @IsString()
    @IsOptional()
    softSkills?: string;

    @ApiProperty({ example: 'Medellín' })
    @IsString()
    @IsNotEmpty()
    location: string;

    @ApiProperty({ enum: Modality, example: Modality.HYBRID })
    @IsEnum(Modality)
    @IsNotEmpty()
    modality: Modality;

    @ApiProperty({ example: '$3.000.000 - $5.000.000', required: false })
    @IsString()
    @IsOptional()
    salaryRange?: string;

    @ApiProperty({ example: 'Riwi' })
    @IsString()
    @IsNotEmpty()
    company: string;

    @ApiProperty({ example: 10 })
    @IsInt()
    @Min(1)
    @IsNotEmpty()
    maxApplicants: number;
}
