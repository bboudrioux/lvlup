import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { Level } from '@prisma/client';

export class UpdateNameDto {
  @ApiProperty({ example: 'Alice' }) @IsString() name: string;
}
export class UpdateLevelDto {
  @ApiProperty({ enum: Level }) @IsEnum(Level) level: Level;
}
export class DateRangeDto {
  @ApiProperty({ example: '2026-05-01' }) @IsDateString() firstDay: string;
  @ApiProperty({ example: '2026-05-31' }) @IsDateString() lastDay: string;
}
