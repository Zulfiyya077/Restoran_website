import {
  Check,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Category } from './category.entity.js';
import { DishLayer } from './dish-layer.entity.js';

@Entity('dishes')
@Check('CHK_dishes_price', '"price" >= 0')
export class Dish {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('varchar', { length: 120, unique: true })
  name: string;

  /** AZN. PostgreSQL returns numeric as a string, e.g. "10.50". Null: not set yet. */
  @Column('numeric', { precision: 8, scale: 2, nullable: true })
  price: string | null;

  @Column('varchar', { length: 255 })
  image: string;

  @Column('int', { name: 'sort_order' })
  sortOrder: number;

  @ManyToOne(() => Category, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'category_id' })
  category: Relation<Category>;

  @OneToMany(() => DishLayer, (layer) => layer.dish)
  layers: Relation<DishLayer[]>;
}
