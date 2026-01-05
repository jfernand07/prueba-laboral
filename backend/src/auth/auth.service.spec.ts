import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { Role } from '../roles/entities/role.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;

  const mockRepository = {
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };

  const mockJwtService = {
    sign: jest.fn(),
  };

  beforeEach(async () => {
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashed_password');
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
        {
          provide: getRepositoryToken(Role),
          useValue: mockRepository,
        },
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('register', () => {
    it('should successfully register a user', async () => {
      const dto = { name: 'Test', email: 'test@test.com', password: 'pass' };
      mockRepository.findOne.mockResolvedValue(null); // No existing user
      mockRepository.findOne.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 1, name: 'Coder' }); // Role exists
      mockRepository.create.mockReturnValue({ ...dto, id: '1', role: { name: 'Coder' } });
      mockRepository.save.mockResolvedValue({ ...dto, id: '1', role: { name: 'Coder' } });
      mockJwtService.sign.mockReturnValue('token');

      const result = await service.register(dto);
      expect(result).toHaveProperty('access_token');
      expect(result.user).toHaveProperty('id');
    });

    it('should throw ConflictException if email exists', async () => {
      mockRepository.findOne.mockResolvedValue({ id: '1', email: 'test@test.com' });
      await expect(service.register({ name: 'T', email: 'test@test.com', password: 'p' })).rejects.toThrow('El email ya está registrado');
    });

    it('should throw NotFoundException if role not found', async () => {
      mockRepository.findOne.mockResolvedValueOnce(null); // No user
      mockRepository.findOne.mockResolvedValueOnce(null); // No role
      await expect(service.register({ name: 'T', email: 't@t.com', password: 'p' })).rejects.toThrow('Rol CODER no encontrado');
    });
  });

  describe('login', () => {
    it('should return token for valid credentials', async () => {
      const user = { id: '1', email: 'test@test.com', password: 'hashed_password', role: { name: 'Coder' } };
      mockRepository.findOne.mockResolvedValue(user);
      mockJwtService.sign.mockReturnValue('token');

      const result = await service.login({ email: 'test@test.com', password: 'pass' });
      expect(result).toHaveProperty('access_token');
    });

    it('should throw UnauthorizedException if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);
      await expect(service.login({ email: 'wrong@test.com', password: 'pass' })).rejects.toThrow('Credenciales inválidas');
    });

    it('should throw UnauthorizedException if password incorrect', async () => {
      const user = { id: '1', email: 'test@test.com', password: 'hashed_password', role: { name: 'Coder' } };
      mockRepository.findOne.mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);
      await expect(service.login({ email: 'test@test.com', password: 'wrongpass' })).rejects.toThrow('Credenciales inválidas');
    });
  });
});
