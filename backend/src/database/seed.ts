import dataSource from './data-source.js';
import { categories, dishes } from './menu-data.js';
import { seedMenu } from './seed-menu.js';

await dataSource.initialize();
try {
  await seedMenu(dataSource, categories, dishes);
  console.log('Menu seed finished.');
} finally {
  await dataSource.destroy();
}
