import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('identity')
  id: number;

  @Column('varchar', { length: 80, unique: true })
  name: string;

  @Column('int', { name: 'sort_order' })
  sortOrder: number;
}
