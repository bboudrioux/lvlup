import { Body, Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { GroqService } from './groq.service';
import { GenerateSessionDto } from './dto/groq.dto';
@ApiTags('groq') @ApiBearerAuth() @Controller('groq')
export class GroqController {
  constructor(private groq: GroqService) {}
  @Post('generate') @ApiOperation({ summary: 'Generate AI training session' })
  generateSession(@Body() dto: GenerateSessionDto) { return this.groq.generateSession(dto); }
}
