import { Body, Controller, Get, HttpCode, HttpStatus, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { DateRangeDto, UpdateLevelDto, UpdateNameDto } from './dto/users.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Get('me') @ApiOperation({ summary: 'Get profile' })
  getProfile(@CurrentUser() user: AuthUser) { return this.users.getProfile(user.id); }

  @Patch('name') @HttpCode(HttpStatus.NO_CONTENT) @ApiOperation({ summary: 'Update name' })
  updateName(@CurrentUser() user: AuthUser, @Body() dto: UpdateNameDto) { return this.users.updateName(user.id, dto.name); }

  @Patch('level') @HttpCode(HttpStatus.NO_CONTENT) @ApiOperation({ summary: 'Update level' })
  updateLevel(@CurrentUser() user: AuthUser, @Body() dto: UpdateLevelDto) { return this.users.updateLevel(user.id, dto.level); }

  @Post('ratio') @HttpCode(HttpStatus.OK) @ApiOperation({ summary: 'Get monthly ratio' })
  getRatio(@CurrentUser() user: AuthUser, @Body() dto: DateRangeDto) { return this.users.getRatio(user.id, dto); }

  @Post('recap') @HttpCode(HttpStatus.OK) @ApiOperation({ summary: 'Get sport recap' })
  getRecap(@CurrentUser() user: AuthUser, @Body() dto: DateRangeDto) { return this.users.getRecap(user.id, dto); }
}
