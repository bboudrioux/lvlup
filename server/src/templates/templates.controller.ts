import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { TemplatesService } from './templates.service';
import { CreateTemplateDto, UpdateTemplateDto } from './dto/templates.dto';

@ApiTags('templates') @ApiBearerAuth() @Controller('templates')
export class TemplatesController {
  constructor(private templates: TemplatesService) {}
  @Get() @ApiOperation({ summary: 'Get user templates' })
  findAll(@CurrentUser() user: AuthUser) { return this.templates.findAll(user.id); }
  @Get(':id') @ApiOperation({ summary: 'Get template' })
  findOne(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.templates.findOne(id, user.id); }
  @Post() @ApiOperation({ summary: 'Create template' })
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateTemplateDto) { return this.templates.create(user.id, dto); }
  @Patch(':id') @ApiOperation({ summary: 'Update template' })
  update(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTemplateDto) { return this.templates.update(id, user.id, dto); }
  @Delete(':id') @ApiOperation({ summary: 'Delete template' })
  delete(@CurrentUser() user: AuthUser, @Param('id', ParseIntPipe) id: number) { return this.templates.delete(id, user.id); }
}
