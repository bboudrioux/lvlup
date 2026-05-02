import { Test, TestingModule } from '@nestjs/testing';
import { TrainingsController } from './trainings.controller';
import { TrainingsService } from './trainings.service';

const mockTrainings = {
  create: jest.fn().mockResolvedValue({ id: 1, title: 'Run' }),
  findOne: jest.fn().mockResolvedValue({ id: 1 }),
  findByDay: jest.fn().mockResolvedValue([]),
  findByInterval: jest.fn().mockResolvedValue([]),
  update: jest.fn().mockResolvedValue({ id: 1 }),
  delete: jest.fn().mockResolvedValue({}),
  getScore: jest.fn().mockResolvedValue(50),
};

describe('TrainingsController', () => {
  let controller: TrainingsController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrainingsController],
      providers: [{ provide: TrainingsService, useValue: mockTrainings }],
    }).compile();
    controller = module.get(TrainingsController);
  });

  it('create delegates to service with userId', async () => {
    await controller.create({ id: 1, email: 'a@a.com' }, { title: 'Run', date: '2026-05-01', duration: 30, sportId: 1 });
    expect(mockTrainings.create).toHaveBeenCalledWith(1, expect.objectContaining({ title: 'Run' }));
  });

  it('getScore returns score', async () => {
    expect(await controller.getScore({ id: 1, email: 'a@a.com' })).toBe(50);
  });

  it('findOne delegates to service', async () => {
    expect(await controller.findOne(1)).toEqual({ id: 1 });
    expect(mockTrainings.findOne).toHaveBeenCalledWith(1);
  });

  it('findByDay delegates with userId and day', async () => {
    await controller.findByDay({ id: 1, email: 'a@a.com' }, '2026-05-01');
    expect(mockTrainings.findByDay).toHaveBeenCalledWith(1, '2026-05-01');
  });

  it('findByInterval delegates with userId and dto', async () => {
    const dto = { firstDay: '2026-05-01', lastDay: '2026-05-07' };
    await controller.findByInterval({ id: 1, email: 'a@a.com' }, dto as any);
    expect(mockTrainings.findByInterval).toHaveBeenCalledWith(1, dto);
  });

  it('update delegates to service', async () => {
    await controller.update(1, { duration: 60 } as any);
    expect(mockTrainings.update).toHaveBeenCalledWith(1, { duration: 60 });
  });

  it('delete delegates to service', async () => {
    await controller.delete(1);
    expect(mockTrainings.delete).toHaveBeenCalledWith(1);
  });
});
