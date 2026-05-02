import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsPositive, IsString } from 'class-validator';
import { FeedbackAfter, FeedbackDifficulty, FeedbackGlobal } from '@prisma/client';

export class CreateFeedbackDto {
  @ApiProperty() @IsInt() @IsPositive() duration: number;
  @ApiProperty({ enum: FeedbackGlobal }) @IsEnum(FeedbackGlobal) global: FeedbackGlobal;
  @ApiProperty({ enum: FeedbackDifficulty }) @IsEnum(FeedbackDifficulty) difficulty: FeedbackDifficulty;
  @ApiProperty({ enum: FeedbackAfter }) @IsEnum(FeedbackAfter) after: FeedbackAfter;
  @ApiPropertyOptional() @IsOptional() @IsString() details?: string;
  @ApiProperty() @IsInt() @IsPositive() trainingId: number;
}
export class UpdateFeedbackDto extends PartialType(CreateFeedbackDto) {}
