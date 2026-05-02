import { Test, TestingModule } from '@nestjs/testing';
import { TemplatesController } from './templates.controller';
import { TemplatesService } from './templates.service';

const mockTemplates = { findAll: jest.fn().mockResolvedValue([]), findOne: jest.fn().mockResolvedValue({ id: 1 }), create: jest.fn().mockResolvedValue({ id: 1 }), update: jest.fn().mockResolvedValue({ id: 1 }), delete: jest.fn().mockResolvedValue({}) };

describe('TemplatesController', () => {
  let controller: TemplatesController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TemplatesController],
      providers: [{ provide: TemplatesService, useValue: mockTemplates }],
    }).compile();
    controller = module.get(TemplatesController);
  });
  it('findAll delegates with userId', async () => {
    await controller.findAll({ id: 1, email: 'a@a.com' });
    expect(mockTemplates.findAll).toHaveBeenCalledWith(1);
  });
  it('create delegates with userId', async () => {
    await controller.create({ id: 1, email: 'a@a.com' }, { title: 'T1', sportId: 1 });
    expect(mockTemplates.create).toHaveBeenCalledWith(1, expect.objectContaining({ title: 'T1' }));
  });

  it('findOne delegates to service', async () => {
    expect(await controller.findOne(1)).toEqual({ id: 1 });
    expect(mockTemplates.findOne).toHaveBeenCalledWith(1);
  });

  it('update delegates to service', async () => {
    await controller.update(1, { title: 'Updated' } as any);
    expect(mockTemplates.update).toHaveBeenCalledWith(1, { title: 'Updated' });
  });

  it('delete delegates to service', async () => {
    await controller.delete(1);
    expect(mockTemplates.delete).toHaveBeenCalledWith(1);
  });
});
