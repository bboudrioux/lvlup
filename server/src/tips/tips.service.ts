import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class TipsService {
  constructor(private prisma: PrismaService) {}
  findAll() { return this.prisma.tip.findMany(); }
}
