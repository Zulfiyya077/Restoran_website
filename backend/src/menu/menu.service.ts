import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity.js';
import { Dish } from './dish.entity.js';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Category)
    private readonly categories: Repository<Category>,
    @InjectRepository(Dish)
    private readonly dishes: Repository<Dish>,
  ) {}

  async findCategories() {
    const categories = await this.categories.find({
      order: { sortOrder: 'ASC', id: 'ASC' },
    });
    return categories.map(({ id, name }) => ({ id, name }));
  }

  /** Dishes in the shape of the site's `menuItems`, with layers bottom to top. */
  async findDishes() {
    const dishes = await this.dishes.find({
      relations: { category: true, layers: true },
      order: { sortOrder: 'ASC', id: 'ASC', layers: { position: 'ASC' } },
    });
    return dishes.map(({ id, name, price, category, image, layers }) => ({
      id,
      name,
      price,
      category: category.name,
      image,
      layers: layers.map((layer) => ({
        name: layer.name,
        description: layer.description,
        image: layer.image,
        width: layer.width,
        height: layer.height,
        bottom: layer.bottom,
      })),
    }));
  }
}
