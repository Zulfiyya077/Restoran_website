import type { DataSource } from 'typeorm';
import { Category } from '../menu/category.entity.js';
import { DishLayer } from '../menu/dish-layer.entity.js';
import { Dish } from '../menu/dish.entity.js';
import type { SeedDish } from './menu-data.js';

/**
 * Adds the categories, dishes and layers that are missing. Existing rows are
 * never changed, so running it again cannot undo edits made in the database.
 */
export async function seedMenu(
  dataSource: DataSource,
  categoryNames: string[],
  seedDishes: SeedDish[],
) {
  await dataSource.transaction(async (manager) => {
    const categories = new Map(
      (await manager.find(Category)).map((row) => [row.name, row]),
    );
    for (const [sortOrder, name] of categoryNames.entries()) {
      if (!categories.has(name)) {
        categories.set(name, await manager.save(Category, { name, sortOrder }));
      }
    }

    const dishes = new Map(
      (await manager.find(Dish, { relations: { layers: true } })).map((row) => [
        row.name,
        row,
      ]),
    );
    for (const [sortOrder, seed] of seedDishes.entries()) {
      const { name, price, image } = seed;
      const category = categories.get(seed.category);
      const dish =
        dishes.get(name) ??
        (await manager.save(Dish, { name, price, image, sortOrder, category }));

      if (seed.layers && !dish.layers?.length) {
        await manager.insert(
          DishLayer,
          seed.layers.map((layer, position) => ({
            ...layer,
            position,
            dish: { id: dish.id },
          })),
        );
      }
    }
  });
}
