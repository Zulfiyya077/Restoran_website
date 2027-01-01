import { Controller, Get } from '@nestjs/common';
import { MenuService } from './menu.service.js';

@Controller('menu')
export class MenuController {
  constructor(private readonly menu: MenuService) {}

  @Get('categories')
  findCategories() {
    return this.menu.findCategories();
  }

  @Get('dishes')
  findDishes() {
    return this.menu.findDishes();
  }
}
