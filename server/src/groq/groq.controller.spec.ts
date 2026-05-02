import { Test, TestingModule } from '@nestjs/testing';
import { GroqController } from './groq.controller';
import { GroqService } from './groq.service';
import { Level } from '@prisma/client';
const mockGroq = { generateSession: jest.fn().mockResolvedValue('## Session') };
describe('GroqController', () => {
  let controller: GroqController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({ controllers: [GroqController], providers: [{ provide: GroqService, useValue: mockGroq }] }).compile();
    controller = module.get(GroqController);
  });
  it('generateSession returns markdown', async () => {
    expect(await controller.generateSession({ duration: 45, sport: 'running', userLevel: Level.BEGINNER })).toBe('## Session');
  });
});
