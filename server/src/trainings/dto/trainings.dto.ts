import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsEnum, IsInt, IsOptional, IsPositive, IsString } from 'class-validator';
import { TimeOfDay } from '@prisma/client';

export class CreateTrainingDto {
  @ApiProperty() @IsString() title: string;
  @ApiProperty() @IsDateString() date: string;
  @ApiProperty({ description: 'Duration in minutes' }) @IsInt() @IsPositive() duration: number;
  @ApiPropertyOptional() @IsOptional() @IsString() details?: string;
  @ApiPropertyOptional({ enum: TimeOfDay }) @IsOptional() @IsEnum(TimeOfDay) timeOfDay?: TimeOfDay;
  @ApiProperty() @IsInt() @IsPositive() sportId: number;
}
export class UpdateTrainingDto extends PartialType(CreateTrainingDto) {}
export class IntervalDto {
  @ApiProperty() @IsDateString() firstDay: string;
  @ApiProperty() @IsDateString() lastDay: string;
}

export class CompleteTrainingDto {
  @ApiProperty() @IsBoolean() isCompleted: boolean;
}
