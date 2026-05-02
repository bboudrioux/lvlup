import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { SportsService } from './sports.service';
import { UserSportDto } from './dto/sports.dto';

@ApiTags('sports')
@ApiBearerAuth()
@Controller('sports')
export class SportsController {
  constructor(private sports: SportsService) {}

  @Public() @Get() @ApiOperation({ summary: 'All sports' })
  findAll() { return this.sports.findAll(); }

  @Get('me') @ApiOperation({ summary: 'User sports' })
  getUserSports(@CurrentUser() user: AuthUser) { return this.sports.getUserSports(user.id); }

  @Post('me') @ApiOperation({ summary: 'Add sport' })
  addUserSport(@CurrentUser() user: AuthUser, @Body() dto: UserSportDto) { return this.sports.addUserSport(user.id, dto.sportId); }

  @Delete('me/:sportId') @ApiOperation({ summary: 'Remove sport' })
  removeUserSport(@CurrentUser() user: AuthUser, @Param('sportId', ParseIntPipe) sportId: number) {
    return this.sports.removeUserSport(user.id, sportId);
  }
}
