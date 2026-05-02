import { Test, TestingModule } from '@nestjs/testing';
import { FeedbacksController } from './feedbacks.controller';
import { FeedbacksService } from './feedbacks.service';
import { FeedbackAfter, FeedbackDifficulty, FeedbackGlobal } from '@prisma/client';

const mockFeedbacks = { create: jest.fn().mockResolvedValue({ id: 1 }), findByDay: jest.fn().mockResolvedValue([]), update: jest.fn().mockResolvedValue({ id: 1 }), delete: jest.fn().mockResolvedValue(undefined) };

describe('FeedbacksController', () => {
  let controller: FeedbacksController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FeedbacksController],
      providers: [{ provide: FeedbacksService, useValue: mockFeedbacks }],
    }).compile();
    controller = module.get(FeedbacksController);
  });
  it('create calls service', async () => {
    const dto = { duration: 30, global: FeedbackGlobal.EASY, difficulty: FeedbackDifficulty.EASY, after: FeedbackAfter.GOOD, trainingId: 1 };
    await controller.create(dto);
    expect(mockFeedbacks.create).toHaveBeenCalledWith(dto);
  });
  it('findByDay calls service with userId', async () => {
    await controller.findByDay({ id: 1, email: 'a@a.com' }, '2026-05-01');
    expect(mockFeedbacks.findByDay).toHaveBeenCalledWith(1, '2026-05-01');
  });

  it('update calls service', async () => {
    const dto = { duration: 60, global: FeedbackGlobal.MEDIUM, difficulty: FeedbackDifficulty.MEDIUM, after: FeedbackAfter.GOOD };
    await controller.update(1, dto as any);
    expect(mockFeedbacks.update).toHaveBeenCalledWith(1, dto);
  });

  it('delete calls service', async () => {
    await controller.delete(1);
    expect(mockFeedbacks.delete).toHaveBeenCalledWith(1);
  });
});
