import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';
import { Dish } from './dish.entity.js';

/** One ingredient image of the exploded view. Sizes are in scene units. */
@Entity('dish_layers')
@Unique('UQ_dish_layers_position', ['dish', 'position'])
export class DishLayer {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @ManyToOne(() => Dish, (dish) => dish.layers, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'dish_id' })
  dish: Relation<Dish>;

  /** 0 is the bottom layer. */
  @Column('int')
  position: number;

  @Column('varchar', { length: 120 })
  name: string;

  @Column('text')
  description: string;

  @Column('varchar', { length: 255 })
  image: string;

  @Column('int')
  width: number;

  @Column('int')
  height: number;

  @Column('int')
  bottom: number;
}
