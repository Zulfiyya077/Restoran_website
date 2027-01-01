import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { CreateReservationDto } from './create-reservation.dto.js';
import { ReservationsService } from './reservations.service.js';

// Reservations hold names and phone numbers. Do not add a route that reads
// them before there is authentication.
@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservations: ReservationsService) {}

  @Post()
  @UseGuards(ThrottlerGuard)
  async create(@Body() input: CreateReservationDto) {
    const { id } = await this.reservations.create(input);
    return { ok: true, id, message: 'Rezervasiya sorğunuz qeydə alındı.' };
  }
}
