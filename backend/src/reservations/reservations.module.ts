import { Module } from '@nestjs/common';
import { minutes, ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './reservation.entity.js';
import { ReservationsController } from './reservations.controller.js';
import { ReservationsService } from './reservations.service.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Reservation]),
    // Per IP address. Rejected attempts count too, so this leaves room for typos.
    ThrottlerModule.forRoot([{ limit: 10, ttl: minutes(10) }]),
  ],
  controllers: [ReservationsController],
  providers: [ReservationsService],
})
export class ReservationsModule {}
