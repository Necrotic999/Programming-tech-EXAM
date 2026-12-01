// Функціональні тести (чорна скринька) через HTTP-інтерфейс
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Tax API (функціональні тести)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /health -> 200', async () => {
    const res = await request(app.getHttpServer()).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('GET /tax?group=2 -> 1729.4', async () => {
    const res = await request(app.getHttpServer()).get('/tax?group=2');
    expect(res.status).toBe(200);
    expect(res.body.tax).toBe(1729.4);
  });

  it('GET /tax?group=3&income=200000 -> 10000', async () => {
    const res = await request(app.getHttpServer()).get(
      '/tax?group=3&income=200000',
    );
    expect(res.status).toBe(200);
    expect(res.body.tax).toBe(10000);
  });

  it.each(['0', '5', 'abc', ''])('GET /tax?group=%p -> 400', async (g) => {
    const res = await request(app.getHttpServer()).get(`/tax?group=${g}`);
    expect(res.status).toBe(400);
  });

  it('GET /tax без параметра group -> 400', async () => {
    const res = await request(app.getHttpServer()).get('/tax');
    expect(res.status).toBe(400);
  });
});
