import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('reservations')
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('varchar', { length: 80 })
  name: string;

  /** Normalised to +994XXXXXXXXX. */
  @Column('varchar', { length: 13 })
  phone: string;

  /** Date and time are wall-clock values in Baku. */
  @Column('date')
  date: string;

  @Column('time')
  time: string;

  @Column('varchar', { length: 8 })
  guests: string;

  @Column('varchar', { length: 400, default: '' })
  notes: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}
