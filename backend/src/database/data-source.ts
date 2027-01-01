import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';
import { validateEnv } from '../config/env.js';
import { databaseOptions } from './database-options.js';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

/** Used by the TypeORM CLI and the seed script, outside of Nest. */
export default new DataSource(
  databaseOptions(validateEnv(process.env).DATABASE_URL),
);
