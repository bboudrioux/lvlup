import { Test, TestingModule } from '@nestjs/testing';
import { TipsService } from './tips.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrisma = { tip: { findMany: jest.fn() } };
describe('TipsService', () => {
  let service: TipsService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TipsService, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    service = module.get(TipsService);
  });
  it('findAll returns all tips', async () => {
    mockPrisma.tip.findMany.mockResolvedValue([{ id: 1 }, { id: 2 }]);
    expect(await service.findAll()).toHaveLength(2);
    expect(mockPrisma.tip.findMany).toHaveBeenCalledWith();
  });
});
