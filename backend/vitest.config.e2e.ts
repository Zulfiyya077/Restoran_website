import { existsSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

const databaseUrl = process.env.TEST_DATABASE_URL ?? '';
if (!/_test$/.test(databaseUrl)) {
  throw new Error(
    'TEST_DATABASE_URL must point to a database whose name ends with _test: the tests wipe it.',
  );
}

export default defineConfig({
  test: {
    globals: true,
    include: ['test/**/*.e2e-spec.ts'],
    env: {
      DATABASE_URL: databaseUrl,
      CORS_ORIGIN: 'https://site.test',
      TRUST_PROXY_HOPS: '1',
    },
  },
});
