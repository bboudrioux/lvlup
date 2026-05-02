import { Test, TestingModule } from '@nestjs/testing';
import { SportsController } from './sports.controller';
import { SportsService } from './sports.service';

const mockSports = {
  findAll: jest.fn().mockResolvedValue([{ id: 1, name: 'football' }]),
  addUserSport: jest.fn().mockResolvedValue({}),
  removeUserSport: jest.fn().mockResolvedValue({}),
  getUserSports: jest.fn().mockResolvedValue([]),
};

describe('SportsController', () => {
  let controller: SportsController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SportsController],
      providers: [{ provide: SportsService, useValue: mockSports }],
    }).compile();
    controller = module.get(SportsController);
  });
  it('findAll returns sports', async () => { expect(await controller.findAll()).toHaveLength(1); });
  it('addUserSport calls service', async () => {
    await controller.addUserSport({ id: 1, email: 'a@a.com' }, { sportId: 2 });
    expect(mockSports.addUserSport).toHaveBeenCalledWith(1, 2);
  });

  it('getUserSports returns user sports', async () => {
    await controller.getUserSports({ id: 1, email: 'a@a.com' });
    expect(mockSports.getUserSports).toHaveBeenCalledWith(1);
  });

  it('removeUserSport calls service', async () => {
    await controller.removeUserSport({ id: 1, email: 'a@a.com' }, 3);
    expect(mockSports.removeUserSport).toHaveBeenCalledWith(1, 3);
  });
});
