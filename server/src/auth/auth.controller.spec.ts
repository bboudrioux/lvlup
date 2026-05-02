import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

const mockAuth = {
  login: jest.fn().mockResolvedValue({ user: { id: 1, email: 'a@a.com' }, accessToken: 'tok' }),
  register: jest.fn().mockResolvedValue({ user: { id: 2, email: 'b@b.com' }, accessToken: 'tok' }),
};

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: mockAuth }],
    }).compile();
    controller = module.get(AuthController);
    jest.clearAllMocks();
  });

  it('should be defined', () => expect(controller).toBeDefined());
  it('login should return token', async () => {
    const result = await controller.login({ email: 'a@a.com', password: 'password123' });
    expect(result.accessToken).toBe('tok');
  });
  it('register should return token', async () => {
    const result = await controller.register({ email: 'b@b.com', password: 'password123' });
    expect(result.accessToken).toBe('tok');
  });
});
