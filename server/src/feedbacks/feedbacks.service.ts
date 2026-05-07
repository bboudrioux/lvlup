import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFeedbackDto, UpdateFeedbackDto } from './dto/feedbacks.dto';

@Injectable()
export class FeedbacksService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateFeedbackDto, userId: number) {
    const training = await this.prisma.training.findFirst({ where: { id: dto.trainingId, userId } });
    if (!training) throw new NotFoundException('Training not found');
    const feedback = await this.prisma.feedback.create({ data: dto });
    await this.prisma.training.update({ where: { id: dto.trainingId }, data: { isCompleted: true } });
    return feedback;
  }

  findByDay(userId: number, day: string) {
    return this.prisma.feedback.findMany({ where: { training: { userId, date: new Date(day) } }, include: { training: { include: { sport: true } } } });
  }

  async update(id: number, userId: number, dto: UpdateFeedbackDto) {
    const feedback = await this.prisma.feedback.findFirst({ where: { id, training: { userId } } });
    if (!feedback) throw new NotFoundException('Feedback not found');
    return this.prisma.feedback.update({ where: { id }, data: dto });
  }

  async delete(id: number, userId: number) {
    const feedback = await this.prisma.feedback.findFirst({ where: { id, training: { userId } } });
    if (!feedback) throw new NotFoundException('Feedback not found');
    await this.prisma.feedback.delete({ where: { id } });
    await this.prisma.training.update({ where: { id: feedback.trainingId }, data: { isCompleted: false } });
    return feedback;
  }
}
