import { Test, TestingModule } from '@nestjs/testing';
import { VacanciesService } from './vacancies.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Vacancy } from './entities/vacancy.entity';
import { Technology } from '../technologies/entities/technology.entity';

describe('VacanciesService', () => {
  let service: VacanciesService;

  const mockRepository = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    remove: jest.fn(),
    createQueryBuilder: jest.fn(() => ({
      leftJoinAndSelect: jest.fn().mockReturnThis(),
      where: jest.fn().mockReturnThis(),
      andWhere: jest.fn().mockReturnThis(),
      getMany: jest.fn().mockReturnValue([]),
    })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VacanciesService,
        {
          provide: getRepositoryToken(Vacancy),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(Technology),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<VacanciesService>(VacanciesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a vacancy', async () => {
      const dto = {
        title: 'Java Dev',
        company: 'Riwi',
        salaryRange: '1000',
        location: 'Remote',
        description: 'Desc',
        maxApplicants: 10,
        technologies: ['Java'],
        seniority: 'Junior',
        modality: 'remoto' as any
      };
      mockRepository.create.mockReturnValue({ ...dto, id: '1', Technology: [] });
      mockRepository.save.mockResolvedValue({ ...dto, id: '1', Technology: [] });

      const result = await service.create(dto);
      expect(result).toHaveProperty('id');
    });
  });

  describe('findAll', () => {
    it('should return an array of vacancies', async () => {
      mockRepository.find.mockResolvedValue([]);
      const result = await service.findAll();
      expect(result).toEqual([]);
    });

    it('should filter by query', async () => {
      const queryBuilder = {
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        andWhere: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([]),
      };
      mockRepository.createQueryBuilder.mockReturnValue(queryBuilder);
      const result = await service.findAll('Java', 'Junior');
      expect(result).toEqual([]);
      expect(queryBuilder.andWhere).toHaveBeenCalledTimes(2);
    });
  });

  describe('findOne', () => {
    it('should return a vacancy', async () => {
      const vacancy = { id: '1', title: 'Java' };
      mockRepository.findOne.mockResolvedValue(vacancy);
      expect(await service.findOne('1')).toEqual(vacancy);
    });

    it('should throw NotFoundException', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      await expect(service.findOne('1')).rejects.toThrow();
    });
  });

  describe('update', () => {
    it('should update a vacancy and technologies', async () => {
      const vacancy = { id: '1', title: 'Java', technologies: [] };
      mockRepository.findOne.mockResolvedValueOnce(vacancy); // for findOne inside update
      mockRepository.findOne.mockImplementation(({ where }) => {
        if (where.name === 'Node') return Promise.resolve(null);
        return Promise.resolve(null);
      });
      mockRepository.create.mockReturnValue({ name: 'Node' });
      mockRepository.save.mockResolvedValueOnce({ name: 'Node' }); // save tech
      mockRepository.save.mockResolvedValueOnce({ ...vacancy, title: 'Updated' }); // save vacancy

      expect(await service.update('1', { title: 'Updated', technologies: ['Node'] })).toHaveProperty('title', 'Updated');
    });

    it('should throw NotFoundException on update', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      await expect(service.update('1', {})).rejects.toThrow();
    });
  });

  describe('remove', () => {
    it('should remove a vacancy', async () => {
      const vacancy = { id: '1', title: 'Java' };
      mockRepository.findOne.mockResolvedValue(vacancy);
      mockRepository.remove.mockResolvedValue(vacancy);

      expect(await service.remove('1')).toEqual({ message: 'Vacante eliminada exitosamente' });
    });

    it('should throw NotFoundException on remove', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      await expect(service.remove('1')).rejects.toThrow();
    });
  });

  describe('additional', () => {
    it('should toggle active', async () => {
      const vacancy = { id: '1', isActive: true };
      mockRepository.findOne.mockResolvedValue(vacancy);
      mockRepository.save.mockResolvedValue({ ...vacancy, isActive: false });
      expect(await service.toggleActive('1', false)).toHaveProperty('isActive', false);
    });

    it('should check available slots', async () => {
      mockRepository.findOne.mockResolvedValue({ id: '1', maxApplicants: 5, applications: [{}, {}] });
      expect(await service.hasAvailableSlots('1')).toBe(true);

      mockRepository.findOne.mockResolvedValue({ id: '1', maxApplicants: 2, applications: [{}, {}] });
      expect(await service.hasAvailableSlots('1')).toBe(false);
    });
  });
});

