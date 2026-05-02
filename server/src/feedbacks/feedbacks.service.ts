import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFeedbackDto, UpdateFeedbackDto } from './dto/feedbacks.dto';

@Injectable()
export class FeedbacksService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateFeedbackDto) {
    const feedback = await this.prisma.feedback.create({ data: dto });
    await this.prisma.training.update({ where: { id: dto.trainingId }, data: { isCompleted: true } });
    return feedback;
  }
  findByDay(userId: number, day: string) {
    return this.prisma.feedback.findMany({ where: { training: { userId, date: new Date(day) } }, include: { training: { include: { sport: true } } } });
  }
  update(id: number, dto: UpdateFeedbackDto) { return this.prisma.feedback.update({ where: { id }, data: dto }); }
  async delete(id: number) {
    const feedback = await this.prisma.feedback.delete({ where: { id } });
    await this.prisma.training.update({ where: { id: feedback.trainingId }, data: { isCompleted: false } });
  }
}
