import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module.js';
import { setupApp } from '../src/app.setup.js';
import { categories, dishes } from '../src/database/menu-data.js';
import { seedMenu } from '../src/database/seed-menu.js';
import { Category } from '../src/menu/category.entity.js';
import { Dish } from '../src/menu/dish.entity.js';
import { Reservation } from '../src/reservations/reservation.entity.js';

const valid = {
  name: 'Aysel Məmmədova',
  phone: '050 123 45 67',
  date: '2099-05-20',
  guests: '4',
  time: '19:30',
};

describe('API', () => {
  let app: NestExpressApplication;
  let dataSource: DataSource;
  let visitors = 0;

  const get = (path: string) => request(app.getHttpServer()).get(path);

  /** Each call is a new visitor unless `ip` is given, to stay under the limit. */
  const reserve = (body: unknown, ip = `203.0.113.${++visitors}`) =>
    request(app.getHttpServer())
      .post('/api/reservations')
      .set('X-Forwarded-For', ip)
      .set('Content-Type', 'application/json')
      .send(typeof body === 'string' ? body : JSON.stringify(body));

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = module.createNestApplication<NestExpressApplication>();
    setupApp(app);
    await app.init();

    dataSource = app.get(DataSource);
    await dataSource.dropDatabase();
    await dataSource.runMigrations();
    await seedMenu(dataSource, categories, dishes);
  });

  afterAll(() => app?.close());

  it('has migrations that match the entities', async () => {
    const { upQueries } = await dataSource.driver.createSchemaBuilder().log();
    expect(upQueries).toEqual([]);
  });

  it('reports health', () =>
    get('/api/health').expect(200).expect({ ok: true }));

  describe('menu', () => {
    it('lists the categories in order', async () => {
      const { body } = await get('/api/menu/categories').expect(200);
      expect(body.map((row: Category) => row.name)).toEqual(categories);
    });

    it('lists the dishes in the shape of the mock data', async () => {
      const { body } = await get('/api/menu/dishes').expect(200);
      expect(body).toEqual(
        dishes.map((dish) => ({
          layers: [],
          ...dish,
          id: expect.any(Number),
        })),
      );
    });

    it('seeds again without duplicates or overwriting edits', async () => {
      const edited = { name: dishes[0].name };
      await dataSource.manager.update(Dish, edited, { price: '5.25' });

      await seedMenu(dataSource, categories, dishes);

      expect(await dataSource.manager.count(Category)).toBe(categories.length);
      expect(await dataSource.manager.count(Dish)).toBe(dishes.length);
      expect(await dataSource.manager.findOneBy(Dish, edited)).toMatchObject({
        price: '5.25',
      });
    });

    it('returns a missing price as null and layers from bottom to top', async () => {
      const layer = { description: '-', image: '/x.webp', width: 1, height: 1 };
      const layers = [
        { ...layer, name: 'alt', bottom: -10 },
        { ...layer, name: 'orta', bottom: 0 },
        { ...layer, name: 'üst', bottom: 10 },
      ];
      const dish = {
        name: 'Test yeməyi',
        price: null,
        category: categories[0],
        image: '/x.webp',
      };
      await seedMenu(dataSource, categories, [dish]);
      await seedMenu(dataSource, categories, [{ ...dish, layers }]);
      await seedMenu(dataSource, categories, [{ ...dish, layers }]);

      const { body } = await get('/api/menu/dishes').expect(200);
      expect(body).toContainEqual({ ...dish, id: expect.any(Number), layers });
    });
  });

  describe('reservations', () => {
    it('saves a valid reservation', async () => {
      const { body } = await reserve(valid).expect(201);
      expect(body).toEqual({
        ok: true,
        id: expect.any(String),
        message: 'Rezervasiya sorğunuz qeydə alındı.',
      });
      expect(
        await dataSource.manager.findOneBy(Reservation, { id: body.id }),
      ).toMatchObject({
        ...valid,
        phone: '+994501234567',
        time: '19:30:00',
      });
    });

    it('saves an optional note', async () => {
      const { body } = await reserve({ ...valid, notes: 'Pəncərə yanı' }).expect(201);
      expect(
        await dataSource.manager.findOneBy(Reservation, { id: body.id }),
      ).toMatchObject({ notes: 'Pəncərə yanı' });
    });

    it('rejects invalid and unknown fields without saving', async () => {
      const before = await dataSource.manager.count(Reservation);
      await reserve({ ...valid, phone: '123', time: '03:00', vip: true })
        .expect(400)
        .expect({
          ok: false,
          error: 'Formada səhv var. Zəhmət olmasa sahələri yoxlayın.',
          errors: {
            vip: 'Naməlum sahə.',
            phone: 'Düzgün Azərbaycan mobil nömrəsi daxil edin.',
            time: 'Rezervasiya saatı 09:00–23:59 aralığında olmalıdır.',
          },
        });
      expect(await dataSource.manager.count(Reservation)).toBe(before);
    });

    it('rejects malformed JSON', () =>
      reserve('{').expect(400).expect({
        ok: false,
        error: 'Sorğu JSON formatında olmalıdır.',
      }));

    it('cannot be read', async () => {
      const { body } = await reserve(valid).expect(201);
      await get('/api/reservations').expect(404);
      await get(`/api/reservations/${body.id}`).expect(404);
    });

    it('limits one visitor to 10 attempts without blocking others', async () => {
      const ip = '198.51.100.1';
      for (let attempt = 0; attempt < 10; attempt++) {
        await reserve({}, ip).expect(400);
      }
      const { body, headers } = await reserve(valid, ip).expect(429);
      expect(body).toEqual({
        ok: false,
        error: 'Çox sayda sorğu göndərildi. Bir az sonra yenidən cəhd edin.',
      });
      expect(headers['retry-after']).toBeDefined();
      await reserve(valid).expect(201);
    });
  });

  it('allows only the configured origin', async () => {
    const allowed = await get('/api/health').set('Origin', 'https://site.test');
    expect(allowed.headers['access-control-allow-origin']).toBe(
      'https://site.test',
    );
    const other = await get('/api/health').set('Origin', 'https://evil.test');
    expect(other.headers['access-control-allow-origin']).toBeUndefined();
  });
});
