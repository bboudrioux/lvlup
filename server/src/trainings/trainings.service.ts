import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTrainingDto, IntervalDto, UpdateTrainingDto } from './dto/trainings.dto';

@Injectable()
export class TrainingsService {
  constructor(private prisma: PrismaService) {}

  create(userId: number, dto: CreateTrainingDto) {
    const { date, ...rest } = dto;
    return this.prisma.training.create({
      data: { ...rest, date: new Date(date), userId },
      include: { sport: { select: { name: true } } },
    });
  }

  async findOne(id: number, userId: number) {
    const t = await this.prisma.training.findFirst({ where: { id, userId }, include: { sport: { select: { name: true } }, feedback: true } });
    if (!t) throw new NotFoundException('Training not found');
    return t;
  }

  findByDay(userId: number, day: string) {
    return this.prisma.training.findMany({ where: { userId, date: new Date(day), isCompleted: false }, include: { sport: { select: { name: true } } } });
  }

  findByInterval(userId: number, dto: IntervalDto) {
    return this.prisma.training.findMany({ where: { userId, date: { gte: new Date(dto.firstDay), lte: new Date(dto.lastDay) } }, select: { date: true } });
  }

  async update(id: number, userId: number, dto: UpdateTrainingDto) {
    await this.findOne(id, userId);
    const { date, ...rest } = dto;
    return this.prisma.training.update({ where: { id }, data: { ...rest, ...(date ? { date: new Date(date) } : {}) } });
  }

  async delete(id: number, userId: number) {
    await this.findOne(id, userId);
    return this.prisma.training.delete({ where: { id } });
  }

  async getScore(userId: number): Promise<number> {
    const count = await this.prisma.training.count({ where: { userId, isCompleted: true } });
    return count * 10;
  }

  markComplete(id: number, isCompleted: boolean) {
    return this.prisma.training.update({ where: { id }, data: { isCompleted } });
  }
}
