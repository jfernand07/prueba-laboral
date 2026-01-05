import { Test, TestingModule } from '@nestjs/testing';
import { VacanciesController } from './vacancies.controller';
import { VacanciesService } from './vacancies.service';
import { ApiKeyGuard } from '../auth/guards/api-key.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

describe('VacanciesController', () => {
  let controller: VacanciesController;

  const mockVacanciesService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    toggleActive: jest.fn(),
  };

  const mockGuard = {
    canActivate: jest.fn(() => true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VacanciesController],
      providers: [
        {
          provide: VacanciesService,
          useValue: mockVacanciesService,
        },
      ],
    })
      .overrideGuard(ApiKeyGuard)
      .useValue(mockGuard)
      .overrideGuard(JwtAuthGuard)
      .useValue(mockGuard)
      .overrideGuard(RolesGuard)
      .useValue(mockGuard)
      .compile();

    controller = module.get<VacanciesController>(VacanciesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a vacancy', async () => {
      const dto: any = { title: 'Test' };
      mockVacanciesService.create.mockResolvedValue(dto);
      expect(await controller.create(dto)).toEqual(dto);
    });
  });

  describe('findAll', () => {
    it('should return array of vacancies', async () => {
      mockVacanciesService.findAll.mockResolvedValue([]);
      expect(await controller.findAll('Java', 'Senior')).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a vacancy', async () => {
      const vacancy = { id: '1' };
      mockVacanciesService.findOne.mockResolvedValue(vacancy);
      expect(await controller.findOne('1')).toEqual(vacancy);
    });
  });

  describe('update', () => {
    it('should update a vacancy', async () => {
      const vacancy = { id: '1', title: 'Updated' };
      mockVacanciesService.update.mockResolvedValue(vacancy);
      expect(await controller.update('1', { title: 'Updated' } as any)).toEqual(vacancy);
    });
  });

  describe('remove', () => {
    it('should remove a vacancy', async () => {
      const vacancy = { id: '1' };
      mockVacanciesService.remove.mockResolvedValue(vacancy);
      expect(await controller.remove('1')).toEqual(vacancy);
    });
  });

  describe('toggleActive', () => {
    it('should toggle active status', async () => {
      const vacancy = { id: '1', isActive: true };
      mockVacanciesService.toggleActive.mockResolvedValue({ ...vacancy, isActive: false });
      expect(await controller.toggleActive('1', false)).toHaveProperty('isActive', false);
    });
  });
});

