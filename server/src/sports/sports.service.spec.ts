import { Test, TestingModule } from '@nestjs/testing';
import { SportsService } from './sports.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrisma = {
  sport: { findMany: jest.fn() },
  userHasSport: { create: jest.fn(), delete: jest.fn(), findMany: jest.fn() },
};

describe('SportsService', () => {
  let service: SportsService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SportsService, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    service = module.get(SportsService);
    jest.clearAllMocks();
  });

  it('findAll returns all sports', async () => {
    mockPrisma.sport.findMany.mockResolvedValue([{ id: 1, name: 'football' }]);
    expect(await service.findAll()).toHaveLength(1);
  });
  it('addUserSport creates association', async () => {
    mockPrisma.userHasSport.create.mockResolvedValue({ userId: 1, sportId: 2 });
    await service.addUserSport(1, 2);
    expect(mockPrisma.userHasSport.create).toHaveBeenCalledWith({ data: { userId: 1, sportId: 2 } });
  });
  it('removeUserSport deletes association', async () => {
    mockPrisma.userHasSport.delete.mockResolvedValue({});
    await service.removeUserSport(1, 2);
    expect(mockPrisma.userHasSport.delete).toHaveBeenCalledWith({ where: { userId_sportId: { userId: 1, sportId: 2 } } });
  });
  it('getUserSports returns user sports', async () => {
    mockPrisma.userHasSport.findMany.mockResolvedValue([{ sport: { id: 1, name: 'running' } }]);
    const result = await service.getUserSports(1);
    expect(result[0].sport.name).toBe('running');
  });
});
