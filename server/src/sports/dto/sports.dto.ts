import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class UserSportDto {
  @ApiProperty({ example: 1 }) @IsInt() @IsPositive() sportId: number;
}
