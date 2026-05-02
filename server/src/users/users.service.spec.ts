import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';
import { Level } from '@prisma/client';

const mockPrisma = {
  user: { findUnique: jest.fn(), update: jest.fn() },
  training: { count: jest.fn(), findMany: jest.fn() },
};

describe('UsersService', () => {
  let service: UsersService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    service = module.get(UsersService);
    jest.clearAllMocks();
  });

  it('getProfile should return user without password', async () => {
    mockPrisma.user.findUnique.mockResolvedValue({ id: 1, email: 'a@a.com', name: 'Alice', level: Level.BEGINNER, password: 'hashed', sports: [] });
    const result = await service.getProfile(1);
    expect(result).not.toHaveProperty('password');
    expect(result.email).toBe('a@a.com');
  });

  it('getProfile should throw NotFoundException if not found', async () => {
    mockPrisma.user.findUnique.mockResolvedValue(null);
    await expect(service.getProfile(99)).rejects.toThrow();
  });

  it('updateName should call prisma.user.update', async () => {
    mockPrisma.user.update.mockResolvedValue({ id: 1, name: 'Bob' });
    await service.updateName(1, 'Bob');
    expect(mockPrisma.user.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { name: 'Bob' } });
  });

  it('updateLevel should call prisma.user.update', async () => {
    mockPrisma.user.update.mockResolvedValue({ id: 1, level: Level.INTERMEDIATE });
    await service.updateLevel(1, Level.INTERMEDIATE);
    expect(mockPrisma.user.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { level: Level.INTERMEDIATE } });
  });

  it('getRatio should return percentage', async () => {
    mockPrisma.training.count.mockResolvedValueOnce(10).mockResolvedValueOnce(8);
    const result = await service.getRatio(1, { firstDay: '2026-05-01', lastDay: '2026-05-31' });
    expect(result).toBe(80);
  });

  it('getRatio should return 0 when no trainings', async () => {
    mockPrisma.training.count.mockResolvedValue(0);
    const result = await service.getRatio(1, { firstDay: '2026-05-01', lastDay: '2026-05-31' });
    expect(result).toBe(0);
  });

  it('getRecap should group by sport', async () => {
    mockPrisma.training.findMany.mockResolvedValue([
      { sport: { name: 'football' } }, { sport: { name: 'football' } }, { sport: { name: 'running' } },
    ]);
    const result = await service.getRecap(1, { firstDay: '2026-05-01', lastDay: '2026-05-31' });
    expect(result).toEqual(expect.arrayContaining([{ name: 'football', total: 2 }, { name: 'running', total: 1 }]));
  });
});
