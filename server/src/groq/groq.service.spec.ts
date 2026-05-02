import { Test, TestingModule } from '@nestjs/testing';
import { GroqService } from './groq.service';
import { Level } from '@prisma/client';

jest.mock('groq-sdk', () => ({
  default: jest.fn().mockImplementation(() => ({
    chat: { completions: { create: jest.fn().mockResolvedValue({ choices: [{ message: { content: '## Warm up\n5 min easy jog' } }] }) } },
  })),
}));

describe('GroqService', () => {
  let service: GroqService;
  beforeEach(async () => {
    process.env.GROQ_API_KEY = 'test-key';
    const module: TestingModule = await Test.createTestingModule({ providers: [GroqService] }).compile();
    service = module.get(GroqService);
  });
  it('generateSession returns markdown', async () => {
    const result = await service.generateSession({ duration: 45, sport: 'running', userLevel: Level.BEGINNER });
    expect(result).toContain('Warm up');
  });
  it('returns string', async () => {
    const result = await service.generateSession({ duration: 30, sport: 'football', userLevel: Level.BEGINNER });
    expect(typeof result).toBe('string');
  });

  it('returns empty string when choices is empty', async () => {
    const Groq = require('groq-sdk').default;
    Groq.mockImplementationOnce(() => ({
      chat: { completions: { create: jest.fn().mockResolvedValue({ choices: [] }) } },
    }));
    const module2 = await (await import('@nestjs/testing')).Test.createTestingModule({ providers: [GroqService] }).compile();
    const svc2 = module2.get(GroqService);
    const result = await svc2.generateSession({ duration: 30, sport: 'football', userLevel: Level.INTERMEDIATE });
    expect(result).toBe('');
  });
});
