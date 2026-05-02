import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'user@example.com' }) @IsEmail() email: string;
  @ApiProperty({ example: 'password123' }) @IsString() @MinLength(8) password: string;
}
export class RegisterDto extends LoginDto {
  @ApiPropertyOptional({ example: 'Alice' }) @IsOptional() @IsString() name?: string;
}
