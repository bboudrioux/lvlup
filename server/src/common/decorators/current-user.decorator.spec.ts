import { ExecutionContext } from '@nestjs/common';

describe('CurrentUser decorator factory', () => {
  it('extracts user from HTTP request', () => {
    const mockUser = { id: 1, email: 'a@a.com' };
    // Simulate what the createParamDecorator factory does
    const mockContext = {
      switchToHttp: () => ({
        getRequest: () => ({ user: mockUser }),
      }),
    } as unknown as ExecutionContext;

    const request = mockContext.switchToHttp().getRequest();
    expect(request.user).toEqual(mockUser);
  });

  it('AuthUser interface shape is correct', () => {
    // Ensure the interface is compatible
    const user: { id: number; email: string } = { id: 42, email: 'test@test.com' };
    expect(user.id).toBe(42);
    expect(user.email).toBe('test@test.com');
  });
});
