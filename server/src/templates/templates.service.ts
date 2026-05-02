import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTemplateDto, UpdateTemplateDto } from './dto/templates.dto';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}
  findAll(userId: number) { return this.prisma.template.findMany({ where: { userId }, include: { sport: true } }); }
  async findOne(id: number) {
    const t = await this.prisma.template.findUnique({ where: { id }, include: { sport: true } });
    if (!t) throw new NotFoundException('Template not found');
    return t;
  }
  create(userId: number, dto: CreateTemplateDto) { return this.prisma.template.create({ data: { ...dto, userId }, include: { sport: true } }); }
  update(id: number, dto: UpdateTemplateDto) { return this.prisma.template.update({ where: { id }, data: dto }); }
  delete(id: number) { return this.prisma.template.delete({ where: { id } }); }
}
