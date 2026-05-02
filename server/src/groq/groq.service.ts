import { Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';
import { Level } from '@prisma/client';
import { GenerateSessionDto } from './dto/groq.dto';

const LEVEL_MAP: Record<Level, string> = {
  [Level.BEGINNER]: 'Débutant', [Level.INTERMEDIATE]: 'Intermédiaire', [Level.ADVANCED]: 'Confirmé',
};

@Injectable()
export class GroqService {
  private groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  async generateSession(dto: GenerateSessionDto): Promise<string> {
    const level = LEVEL_MAP[dto.userLevel];
    const completion = await this.groq.chat.completions.create({
      messages: [{ role: 'user', content: `Crée moi une séance en français de ${dto.sport} qui durera ${dto.duration} minutes pour un pratiquant ${level} en markdown sans lui donner de titre` }],
      model: 'mixtral-8x7b-32768',
    });
    return completion.choices[0]?.message?.content ?? '';
  }
}
