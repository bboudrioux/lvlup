import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SportsService {
  constructor(private prisma: PrismaService) {}
  findAll() { return this.prisma.sport.findMany({ orderBy: { name: 'asc' } }); }
  addUserSport(userId: number, sportId: number) { return this.prisma.userHasSport.create({ data: { userId, sportId } }); }
  removeUserSport(userId: number, sportId: number) {
    return this.prisma.userHasSport.delete({ where: { userId_sportId: { userId, sportId } } });
  }
  getUserSports(userId: number) {
    return this.prisma.userHasSport.findMany({ where: { userId }, include: { sport: true } });
  }
}
