import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TrainingsService } from './trainings.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrisma = {
  training: { findUnique: jest.fn(), findMany: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn(), count: jest.fn() },
};

describe('TrainingsService', () => {
  let service: TrainingsService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrainingsService, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    service = module.get(TrainingsService);
    jest.clearAllMocks();
  });

  it('create should create training', async () => {
    const dto = { title: 'Run', date: '2026-05-01', duration: 30, sportId: 1 };
    mockPrisma.training.create.mockResolvedValue({ id: 1, ...dto });
    const result = await service.create(1, dto as any);
    expect(result.title).toBe('Run');
    expect(mockPrisma.training.create).toHaveBeenCalledWith({
      data: { title: 'Run', duration: 30, sportId: 1, date: new Date('2026-05-01'), userId: 1 },
      include: { sport: { select: { name: true } } },
    });
  });

  it('findByDay returns trainings', async () => {
    mockPrisma.training.findMany.mockResolvedValue([{ id: 1 }]);
    expect(await service.findByDay(1, '2026-05-01')).toHaveLength(1);
  });

  it('findOne throws NotFoundException', async () => {
    mockPrisma.training.findUnique.mockResolvedValue(null);
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('getScore returns count * 10', async () => {
    mockPrisma.training.count.mockResolvedValue(5);
    expect(await service.getScore(1)).toBe(50);
  });

  it('findByInterval returns dates', async () => {
    mockPrisma.training.findMany.mockResolvedValue([{ date: new Date('2026-05-03') }]);
    expect(await service.findByInterval(1, { firstDay: '2026-05-01', lastDay: '2026-05-07' })).toHaveLength(1);
  });

  it('markComplete updates isCompleted', async () => {
    mockPrisma.training.update.mockResolvedValue({ id: 1, isCompleted: true });
    await service.markComplete(1, true);
    expect(mockPrisma.training.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { isCompleted: true } });
  });

  it('findOne returns training when found', async () => {
    const training = { id: 1, title: 'Run', sport: { name: 'Running' }, feedback: null };
    mockPrisma.training.findUnique.mockResolvedValue(training);
    const result = await service.findOne(1);
    expect(result).toEqual(training);
  });

  it('update with date parses date field', async () => {
    mockPrisma.training.update.mockResolvedValue({ id: 1 });
    await service.update(1, { date: '2026-05-01', duration: 60 } as any);
    expect(mockPrisma.training.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { duration: 60, date: new Date('2026-05-01') },
    });
  });

  it('update without date omits date field', async () => {
    mockPrisma.training.update.mockResolvedValue({ id: 1 });
    await service.update(1, { duration: 45 } as any);
    const call = mockPrisma.training.update.mock.calls[0][0];
    expect(call.data).not.toHaveProperty('date');
    expect(call.data.duration).toBe(45);
  });

  it('delete removes training', async () => {
    mockPrisma.training.delete.mockResolvedValue({});
    await service.delete(1);
    expect(mockPrisma.training.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });
});
