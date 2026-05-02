import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TemplatesService } from './templates.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrisma = { template: { findMany: jest.fn(), findUnique: jest.fn(), create: jest.fn(), update: jest.fn(), delete: jest.fn() } };

describe('TemplatesService', () => {
  let service: TemplatesService;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TemplatesService, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    service = module.get(TemplatesService);
    jest.clearAllMocks();
  });

  it('findAll returns user templates', async () => {
    mockPrisma.template.findMany.mockResolvedValue([{ id: 1 }]);
    expect(await service.findAll(1)).toHaveLength(1);
    expect(mockPrisma.template.findMany).toHaveBeenCalledWith({ where: { userId: 1 }, include: { sport: true } });
  });

  it('findOne throws NotFoundException', async () => {
    mockPrisma.template.findUnique.mockResolvedValue(null);
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('create creates template', async () => {
    mockPrisma.template.create.mockResolvedValue({ id: 1, title: 'T1' });
    const result = await service.create(1, { title: 'T1', sportId: 1 } as any);
    expect(result.title).toBe('T1');
  });

  it('delete removes template', async () => {
    mockPrisma.template.delete.mockResolvedValue({});
    await service.delete(1);
    expect(mockPrisma.template.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('findOne returns template when found', async () => {
    const template = { id: 1, title: 'T1', sport: { id: 1, name: 'Football' } };
    mockPrisma.template.findUnique.mockResolvedValue(template);
    const result = await service.findOne(1);
    expect(result).toEqual(template);
  });

  it('update delegates to prisma', async () => {
    mockPrisma.template.update.mockResolvedValue({ id: 1, title: 'Updated' });
    await service.update(1, { title: 'Updated' } as any);
    expect(mockPrisma.template.update).toHaveBeenCalledWith({ where: { id: 1 }, data: { title: 'Updated' } });
  });
});
