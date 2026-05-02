import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { Level } from '@prisma/client';

const mockUsers = {
  getProfile: jest.fn().mockResolvedValue({ id: 1, email: 'a@a.com', name: 'Alice' }),
  updateName: jest.fn().mockResolvedValue(undefined),
  updateLevel: jest.fn().mockResolvedValue(undefined),
  getRatio: jest.fn().mockResolvedValue(80),
  getRecap: jest.fn().mockResolvedValue([]),
};

describe('UsersController', () => {
  let controller: UsersController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: mockUsers }],
    }).compile();
    controller = module.get(UsersController);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(controller).toBeDefined());
  it('getProfile delegates to service', async () => {
    await controller.getProfile({ id: 1, email: 'a@a.com' });
    expect(mockUsers.getProfile).toHaveBeenCalledWith(1);
  });
  it('updateName delegates to service', async () => {
    await controller.updateName({ id: 1, email: 'a@a.com' }, { name: 'Bob' });
    expect(mockUsers.updateName).toHaveBeenCalledWith(1, 'Bob');
  });
  it('getRatio returns value', async () => {
    const r = await controller.getRatio({ id: 1, email: 'a@a.com' }, { firstDay: '2026-05-01', lastDay: '2026-05-31' });
    expect(r).toBe(80);
  });

  it('updateLevel delegates to service', async () => {
    await controller.updateLevel({ id: 1, email: 'a@a.com' }, { level: Level.ADVANCED });
    expect(mockUsers.updateLevel).toHaveBeenCalledWith(1, Level.ADVANCED);
  });

  it('getRecap returns array', async () => {
    const r = await controller.getRecap({ id: 1, email: 'a@a.com' }, { firstDay: '2026-05-01', lastDay: '2026-05-31' });
    expect(Array.isArray(r)).toBe(true);
    expect(mockUsers.getRecap).toHaveBeenCalledWith(1, { firstDay: '2026-05-01', lastDay: '2026-05-31' });
  });
});
