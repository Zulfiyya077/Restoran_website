import type { DataSourceOptions } from 'typeorm';
import { Category } from '../menu/category.entity.js';
import { DishLayer } from '../menu/dish-layer.entity.js';
import { Dish } from '../menu/dish.entity.js';
import { Reservation } from '../reservations/reservation.entity.js';
import { CreateMenuAndReservations1798785764437 } from './migrations/1798785764437-CreateMenuAndReservations.js';
import { AddReservationNotes1798785764438 } from './migrations/1798785764438-AddReservationNotes.js';

export function databaseOptions(url: string): DataSourceOptions {
  return {
    type: 'postgres',
    url,
    connectTimeoutMS: 5000,
    entities: [Category, Dish, DishLayer, Reservation],
    migrations: [CreateMenuAndReservations1798785764437, AddReservationNotes1798785764438],
    synchronize: false,
    // gen_random_uuid() is built into PostgreSQL 13+, so no extension is needed.
    uuidExtension: 'pgcrypto',
    installExtensions: false,
  };
}
