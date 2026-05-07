import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { FeedbacksService } from './feedbacks.service';
import { CreateFeedbackDto, UpdateFeedbackDto } from './dto/feedbacks.dto';

@ApiTags('feedbacks') @ApiBearerAuth() @Controller('feedbacks')
export class FeedbacksController {
  constructor(private feedbacks: FeedbacksService) {}
  @Post() @ApiOperation({ summary: 'Create feedback + mark training complete' })
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateFeedbackDto) { return this.feedbacks.create(dto, user.id); }
  @Get('day/:day') @ApiOperation({ summary: 'Feedbacks for day' })
  findByDay(@CurrentUser() user: AuthUser, @Param('day') day: string) { return this.feedbacks.findByDay(user.id, day); }
  @Patch(':id') @ApiOperation({ summary: 'Update feedback' })
  update(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFeedbackDto) { return this.feedbacks.update(id, user.id, dto); }
  @Delete(':id') @ApiOperation({ summary: 'Delete feedback + mark training incomplete' })
  delete(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.feedbacks.delete(id, user.id); }
}
