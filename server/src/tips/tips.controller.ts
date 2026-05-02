import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator';
import { TipsService } from './tips.service';
@ApiTags('tips') @Controller('tips')
export class TipsController {
  constructor(private tips: TipsService) {}
  @Public() @Get() @ApiOperation({ summary: 'Get all tips' })
  findAll() { return this.tips.findAll(); }
}
