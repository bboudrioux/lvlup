import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrisma = {
  user: { findUnique: jest.fn(), create: jest.fn() },
};
const mockJwt = { signAsync: jest.fn().mockResolvedValue('mock.jwt.token') };

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: JwtService, useValue: mockJwt },
      ],
    }).compile();
    service = module.get(AuthService);
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return user and accessToken on valid credentials', async () => {
      const hash = await argon2.hash('password123');
      mockPrisma.user.findUnique.mockResolvedValue({ id: 1, email: 'a@a.com', password: hash, name: 'Alice', level: null });
      const result = await service.login({ email: 'a@a.com', password: 'password123' });
      expect(result.accessToken).toBe('mock.jwt.token');
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw UnauthorizedException if user not found', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);
      await expect(service.login({ email: 'x@x.com', password: 'pass' })).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException on wrong password', async () => {
      const hash = await argon2.hash('correct');
      mockPrisma.user.findUnique.mockResolvedValue({ id: 1, email: 'a@a.com', password: hash });
      await expect(service.login({ email: 'a@a.com', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
    });
  });

  describe('register', () => {
    it('should create user and return accessToken', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);
      mockPrisma.user.create.mockResolvedValue({ id: 2, email: 'b@b.com', name: 'Bob', level: null, password: 'hashed' });
      const result = await service.register({ email: 'b@b.com', password: 'password123', name: 'Bob' });
      expect(result.accessToken).toBe('mock.jwt.token');
      expect(result.user).not.toHaveProperty('password');
    });

    it('should throw ConflictException if email exists', async () => {
      mockPrisma.user.findUnique.mockResolvedValue({ id: 1, email: 'b@b.com' });
      await expect(service.register({ email: 'b@b.com', password: 'pass12345' })).rejects.toThrow(ConflictException);
    });
  });
});
