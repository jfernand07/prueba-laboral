import { Test, TestingModule } from '@nestjs/testing';
import { ApplicationsService } from './applications.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Application } from './entities/application.entity';
import { User } from '../users/entities/user.entity';
import { Vacancy } from '../vacancies/entities/vacancy.entity';
import { NotFoundException } from '@nestjs/common';

describe('ApplicationsService', () => {
  let service: ApplicationsService;

  const mockRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    count: jest.fn(),
    createQueryBuilder: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ApplicationsService,
        {
          provide: getRepositoryToken(Application),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(Vacancy),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ApplicationsService>(ApplicationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    const mockUser: any = { id: 'u1' };
    const mockDto = { vacancyId: 'v1' };

    it('should create an application successfully', async () => {
      const mockVacancy = { id: 'v1', isActive: true, maxApplicants: 5, applications: [] };
      mockRepository.findOne.mockImplementation(({ where }) => {
        if (where.id === 'v1') return Promise.resolve(mockVacancy);
        return Promise.resolve(null); // No existing application
      });

      const queryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getCount: jest.fn().mockResolvedValue(0),
      };
      mockRepository.createQueryBuilder.mockReturnValue(queryBuilder);
      mockRepository.create.mockReturnValue({});
      mockRepository.save.mockResolvedValue({ id: 'a1' });

      expect(await service.create(mockDto, mockUser)).toHaveProperty('id');
    });

    it('should throw NotFoundException if vacancy not exists', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      await expect(service.create(mockDto, mockUser)).rejects.toThrow(NotFoundException);
    });

    it('should throw BadRequestException if vacancy not active', async () => {
      mockRepository.findOne.mockResolvedValue({ id: 'v1', isActive: false });
      await expect(service.create(mockDto, mockUser)).rejects.toThrow('La vacante no está activa');
    });

    it('should throw ConflictException if already applied', async () => {
      mockRepository.findOne.mockResolvedValueOnce({ id: 'v1', isActive: true }) // vacancy
        .mockResolvedValueOnce({ id: 'a1' }); // existing app
      await expect(service.create(mockDto, mockUser)).rejects.toThrow('Ya te has postulado');
    });

    it('should throw BadRequestException if capacity full', async () => {
      mockRepository.findOne.mockResolvedValueOnce({ id: 'v1', isActive: true, maxApplicants: 1, applications: [{}] }) // vacancy
        .mockResolvedValueOnce(null); // existing app
      await expect(service.create(mockDto, mockUser)).rejects.toThrow('cupo máximo');
    });

    it('should throw BadRequestException if user has 3 active apps', async () => {
      mockRepository.findOne.mockResolvedValueOnce({ id: 'v1', isActive: true, maxApplicants: 10, applications: [] }) // vacancy
        .mockResolvedValueOnce(null); // existing app

      const queryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getCount: jest.fn().mockResolvedValue(3),
      };
      mockRepository.createQueryBuilder.mockReturnValue(queryBuilder);

      await expect(service.create(mockDto, mockUser)).rejects.toThrow('más de 3 vacantes activas');
    });
  });

  describe('finders', () => {
    it('should findAll', async () => {
      mockRepository.find.mockResolvedValue([]);
      expect(await service.findAll()).toEqual([]);
    });

    it('should findByUser', async () => {
      mockRepository.find.mockResolvedValue([]);
      expect(await service.findByUser('u1')).toEqual([]);
    });

    it('should findByVacancy', async () => {
      mockRepository.find.mockResolvedValue([]);
      expect(await service.findByVacancy('v1')).toEqual([]);
    });
  });
});
