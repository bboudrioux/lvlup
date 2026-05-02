import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtStrategy } from './jwt.strategy';
import { PrismaService } from '../../prisma/prisma.service';

const mockPrisma = { user: { findUnique: jest.fn() } };

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;

  beforeEach(async () => {
    // Provide a real RSA public key so PassportStrategy does not throw
    process.env.JWT_PUBLIC_KEY_BASE64 = 'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3MEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFpSFo3dXhTOTlTN251bGhURzJ4bgpweDNzOERETEdXcmV5enBOL0g4K3J4SHZrR1J4NkwremgvT3BFRThxRE9BYzRwdlBjQ0FxVzNpYU9RSnBXb25kCk4zcVk2S3pSeUl4UWlMSGJhWW52UEFJK1ZyMWowOHQ1TjIzRUFnT1ZvR1NNL2FKdk5mZWxYU3BkMUx4alpic2sKcUpWWjRrQTU1Q3NBVXMyR3J0UjhLNitmOXo2cjI3M0ZpZ1BOa2RVRmszSk51UU9IS010VU1RQXExYWMwcFhRYwpSY3JVMDRvYlQ0OVIvbG1sSU5GODR2Y3EzVWdEZ3BUYnVZTFdXcTFackMwVXVZb082V1gxR0dLc1VxMXc2ODF6ClVkaEJNeDJaRUU2ODhCL2V6WGhHaHRoRFFSdVFWbHJiUTlpWjh4TDFHTlJhZlJjUzcxK214Tno3YkRNdkRrL1cKUHdJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0tCg==';
    const module: TestingModule = await Test.createTestingModule({
      providers: [JwtStrategy, { provide: PrismaService, useValue: mockPrisma }],
    }).compile();
    strategy = module.get(JwtStrategy);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(strategy).toBeDefined();
  });

  it('validate returns user when found', async () => {
    mockPrisma.user.findUnique.mockResolvedValue({ id: 1, email: 'a@a.com' });
    const result = await strategy.validate({ sub: 1, email: 'a@a.com' });
    expect(result).toEqual({ id: 1, email: 'a@a.com' });
  });

  it('validate throws UnauthorizedException when user not found', async () => {
    mockPrisma.user.findUnique.mockResolvedValue(null);
    await expect(strategy.validate({ sub: 99, email: 'x@x.com' })).rejects.toThrow(UnauthorizedException);
  });
});
