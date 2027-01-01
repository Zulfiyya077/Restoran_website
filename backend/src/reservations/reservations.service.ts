import { HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApiException } from '../common/api-exception.js';
import { CreateReservationDto } from './create-reservation.dto.js';
import { Reservation } from './reservation.entity.js';

@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservations: Repository<Reservation>,
  ) {}

  async create(input: CreateReservationDto): Promise<Reservation> {
    try {
      return await this.reservations.save(this.reservations.create(input));
    } catch (cause) {
      throw new ApiException(
        HttpStatus.INTERNAL_SERVER_ERROR,
        'Rezervasiya saxlanılmadı. Bir az sonra yenidən cəhd edin.',
        { cause },
      );
    }
  }
}
