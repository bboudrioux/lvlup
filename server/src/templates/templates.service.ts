import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTemplateDto, UpdateTemplateDto } from './dto/templates.dto';

@Injectable()
export class TemplatesService {
  constructor(private prisma: PrismaService) {}
  findAll(userId: number) { return this.prisma.template.findMany({ where: { userId }, include: { sport: true } }); }
  async findOne(id: number, userId: number) {
    const t = await this.prisma.template.findFirst({ where: { id, userId }, include: { sport: true } });
    if (!t) throw new NotFoundException('Template not found');
    return t;
  }
  create(userId: number, dto: CreateTemplateDto) { return this.prisma.template.create({ data: { ...dto, userId }, include: { sport: true } }); }
  async update(id: number, userId: number, dto: UpdateTemplateDto) {
    await this.findOne(id, userId);
    return this.prisma.template.update({ where: { id }, data: dto });
  }
  async delete(id: number, userId: number) {
    await this.findOne(id, userId);
    return this.prisma.template.delete({ where: { id } });
  }
}
