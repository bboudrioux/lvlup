import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { TrainingsService } from './trainings.service';
import { CompleteTrainingDto, CreateTrainingDto, IntervalDto, UpdateTrainingDto } from './dto/trainings.dto';

@ApiTags('trainings')
@ApiBearerAuth()
@Controller('trainings')
export class TrainingsController {
  constructor(private trainings: TrainingsService) {}

  @Post() @ApiOperation({ summary: 'Create training' })
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateTrainingDto) { return this.trainings.create(user.id, dto); }

  @Get(':id') @ApiOperation({ summary: 'Get training' })
  findOne(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.trainings.findOne(id, user.id); }

  @Get('day/:day') @ApiOperation({ summary: 'Trainings for a day' })
  findByDay(@CurrentUser() user: AuthUser, @Param('day') day: string) { return this.trainings.findByDay(user.id, day); }

  @Post('interval') @ApiOperation({ summary: 'Training dates in interval' })
  findByInterval(@CurrentUser() user: AuthUser, @Body() dto: IntervalDto) { return this.trainings.findByInterval(user.id, dto); }

  @Patch(':id') @ApiOperation({ summary: 'Update training' })
  update(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTrainingDto) { return this.trainings.update(id, user.id, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Delete training' })
  delete(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.trainings.delete(id, user.id); }

  @Get('score/me') @ApiOperation({ summary: 'Gamification score' })
  getScore(@CurrentUser() user: AuthUser) { return this.trainings.getScore(user.id); }

  @Patch(':id/complete') @ApiOperation({ summary: 'Mark training complete or incomplete' })
  complete(@Param('id', ParseIntPipe) id: number, @Body() dto: CompleteTrainingDto) {
    return this.trainings.markComplete(id, dto.isCompleted);
  }
}
