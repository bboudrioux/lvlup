import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsInt, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateTemplateDto {
  @ApiProperty() @IsString() title: string;
  @ApiPropertyOptional() @IsOptional() @IsInt() @IsPositive() duration?: number;
  @ApiPropertyOptional() @IsOptional() @IsString() details?: string;
  @ApiProperty() @IsInt() @IsPositive() sportId: number;
}
export class UpdateTemplateDto extends PartialType(CreateTemplateDto) {}
