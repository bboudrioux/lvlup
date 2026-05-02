import { Injectable, NotFoundException } from '@nestjs/common';
import { Level } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { DateRangeDto } from './dto/users.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { sports: { include: { sport: true } } },
    });
    if (!user) throw new NotFoundException('User not found');
    const { password, ...rest } = user;
    return rest;
  }

  updateName(userId: number, name: string) {
    return this.prisma.user.update({ where: { id: userId }, data: { name } });
  }

  updateLevel(userId: number, level: Level) {
    return this.prisma.user.update({ where: { id: userId }, data: { level } });
  }

  async getRatio(userId: number, dto: DateRangeDto): Promise<number> {
    const range = { gte: new Date(dto.firstDay), lte: new Date(dto.lastDay) };
    const total = await this.prisma.training.count({ where: { userId, date: range } });
    if (total === 0) return 0;
    const validated = await this.prisma.training.count({ where: { userId, isCompleted: true, date: range } });
    return Math.floor((validated / total) * 100);
  }

  async getRecap(userId: number, dto: DateRangeDto) {
    const range = { gte: new Date(dto.firstDay), lte: new Date(dto.lastDay) };
    const trainings = await this.prisma.training.findMany({
      where: { userId, isCompleted: true, date: range },
      include: { sport: { select: { name: true } } },
    });
    const grouped = trainings.reduce((acc, t) => {
      acc[t.sport.name] = (acc[t.sport.name] ?? 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    return Object.entries(grouped).map(([name, total]) => ({ name, total }));
  }
}
