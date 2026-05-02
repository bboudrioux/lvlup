import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('lvlup API (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let authToken: string;

  beforeAll(async () => {
    process.env.DATABASE_URL = process.env.DATABASE_TEST_URL ?? 'postgresql://lvlup:password@localhost:5432/lvlup_test';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    app.setGlobalPrefix('api');
    await app.init();

    prisma = moduleFixture.get(PrismaService);
  });

  afterAll(async () => {
    await prisma.feedback.deleteMany();
    await prisma.training.deleteMany();
    await prisma.template.deleteMany();
    await prisma.userHasSport.deleteMany();
    await prisma.user.deleteMany();
    await prisma.tip.deleteMany();
    await app.close();
  });

  describe('Auth', () => {
    it('POST /api/auth/register — creates user and returns token', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/auth/register')
        .send({ email: 'e2e@lvlup.com', password: 'password123', name: 'E2E User' })
        .expect(201);

      expect(res.body.accessToken).toBeDefined();
      expect(res.body.user.email).toBe('e2e@lvlup.com');
      expect(res.body.user).not.toHaveProperty('password');
      authToken = res.body.accessToken;
    });

    it('POST /api/auth/login — returns token on valid credentials', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/auth/login')
        .send({ email: 'e2e@lvlup.com', password: 'password123' })
        .expect(200);

      expect(res.body.accessToken).toBeDefined();
    });

    it('POST /api/auth/login — 401 on wrong password', async () => {
      await request(app.getHttpServer())
        .post('/api/auth/login')
        .send({ email: 'e2e@lvlup.com', password: 'wrongpassword' })
        .expect(401);
    });
  });

  describe('Users', () => {
    it('GET /api/users/me — returns profile without password', async () => {
      const res = await request(app.getHttpServer())
        .get('/api/users/me')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(res.body.email).toBe('e2e@lvlup.com');
      expect(res.body).not.toHaveProperty('password');
    });

    it('PATCH /api/users/name — updates name', async () => {
      await request(app.getHttpServer())
        .patch('/api/users/name')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Updated Name' })
        .expect(204);
    });
  });

  describe('Sports', () => {
    it('GET /api/sports — public endpoint returns array', async () => {
      await prisma.sport.upsert({ where: { name: 'Football' }, update: {}, create: { name: 'Football' } });
      const res = await request(app.getHttpServer()).get('/api/sports').expect(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('Trainings', () => {
    let trainingId: number;

    it('POST /api/trainings — creates training', async () => {
      const sport = await prisma.sport.upsert({ where: { name: 'Cycling' }, update: {}, create: { name: 'Cycling' } });
      const res = await request(app.getHttpServer())
        .post('/api/trainings')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Morning Ride', date: '2026-05-01', duration: 60, sportId: sport.id })
        .expect(201);

      expect(res.body.title).toBe('Morning Ride');
      trainingId = res.body.id;
    });

    it('GET /api/trainings/:id — retrieves training', async () => {
      const res = await request(app.getHttpServer())
        .get(`/api/trainings/${trainingId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);
      expect(res.body.id).toBe(trainingId);
    });
  });

  describe('Tips', () => {
    it('GET /api/tips — public endpoint returns tips', async () => {
      await prisma.tip.create({ data: { type: 'Entraînement', content: 'E2E test tip' } });
      const res = await request(app.getHttpServer()).get('/api/tips').expect(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThan(0);
    });
  });
});
