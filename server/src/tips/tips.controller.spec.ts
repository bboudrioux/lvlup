import { Test, TestingModule } from '@nestjs/testing';
import { TipsController } from './tips.controller';
import { TipsService } from './tips.service';
const mockTips = { findAll: jest.fn().mockResolvedValue([{ id: 1 }]) };
describe('TipsController', () => {
  let controller: TipsController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({ controllers: [TipsController], providers: [{ provide: TipsService, useValue: mockTips }] }).compile();
    controller = module.get(TipsController);
  });
  it('findAll returns tips', async () => { expect(await controller.findAll()).toHaveLength(1); });
});
