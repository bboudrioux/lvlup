import { Test, TestingModule } from '@nestjs/testing';
import { FeedbacksService } from './feedbacks.service';
import { PrismaService } from '../prisma/prisma.service';
import { FeedbackAfter, FeedbackDifficulty, FeedbackGlobal } from '@prisma/client';

const mockPrisma = { feedback: { create: jest.fn(), findMany: jest.fn(), update: jest.fn(), delete: jest.fn() }, training: { update: jest.fn() } };

describe('FeedbacksService', () => {
  let service: FeedbacksService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FeedbacksService, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    service = module.get(FeedbacksService);
    jest.clearAllMocks();
  });

  it('create creates feedback and marks training complete', async () => {
    const dto = { duration: 45, global: FeedbackGlobal.EASY, difficulty: FeedbackDifficulty.EASY, after: FeedbackAfter.GOOD, trainingId: 1 };
    mockPrisma.feedback.create.mockResolvedValue({ id: 1, ...dto });
    mockPrisma.training.update.mockResolvedValue({});
    await service.create(dto);
    expect(mockPrisma.feedback.create).toHaveBeenCalledWith({ data: dto });
    expect(mockPrisma.training.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { isCompleted: true } });
  });

  it('findByDay returns feedbacks', async () => {
    mockPrisma.feedback.findMany.mockResolvedValue([{ id: 1 }]);
    const result = await service.findByDay(1, '2026-05-01');
    expect(result).toHaveLength(1);
    expect(mockPrisma.feedback.findMany).toHaveBeenCalledWith({
      where: { training: { userId: 1, date: new Date('2026-05-01') } },
      include: { training: { include: { sport: true } } },
    });
  });

  it('delete removes feedback and marks training incomplete', async () => {
    mockPrisma.feedback.delete.mockResolvedValue({ trainingId: 5 });
    mockPrisma.training.update.mockResolvedValue({});
    await service.delete(1);
    expect(mockPrisma.training.update).toHaveBeenCalledWith({ where: { id: 5 }, data: { isCompleted: false } });
  });

  it('update delegates to prisma', async () => {
    const dto = { duration: 60, global: FeedbackGlobal.MEDIUM, difficulty: FeedbackDifficulty.MEDIUM, after: FeedbackAfter.TIRED };
    mockPrisma.feedback.update.mockResolvedValue({ id: 1, ...dto });
    await service.update(1, dto as any);
    expect(mockPrisma.feedback.update).toHaveBeenCalledWith({ where: { id: 1 }, data: dto });
  });
});
