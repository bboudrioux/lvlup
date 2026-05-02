import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsPositive, IsString } from 'class-validator';
import { Level } from '@prisma/client';
export class GenerateSessionDto {
  @ApiProperty() @IsInt() @IsPositive() duration: number;
  @ApiProperty() @IsString() sport: string;
  @ApiProperty({ enum: Level }) @IsEnum(Level) userLevel: Level;
}
