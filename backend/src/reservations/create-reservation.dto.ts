import { Transform, type TransformFnParams } from 'class-transformer';
import { Matches, ValidateBy } from 'class-validator';
import {
  isIsoDate,
  isValidGuests,
  normalizeAzPhone,
  todayInBaku,
} from './reservation-rules.js';

const text = ({ value }: TransformFnParams): string =>
  typeof value === 'string' ? value.trim() : '';

const Satisfies = (
  name: string,
  validate: (value: string) => boolean,
  message: string,
) => ValidateBy({ name, validator: { validate } }, { message });

// Stacked decorators run from the bottom up and stop at the first failure, so
// the format check sits below the range check.
export class CreateReservationDto {
  @Transform((params) => text(params).replace(/\s+/g, ' '))
  // Control characters are refused because PostgreSQL cannot store NUL.
  @Matches(/^\P{Cc}{2,80}$/u, {
    message: 'Ad və soyad 2–80 simvol olmalıdır.',
  })
  name: string;

  @Transform((params) => normalizeAzPhone(text(params)))
  @Matches(/^\+994\d{9}$/, {
    message: 'Düzgün Azərbaycan mobil nömrəsi daxil edin.',
  })
  phone: string;

  @Transform(text)
  @Satisfies(
    'notPast',
    (value) => value >= todayInBaku(),
    'Keçmiş tarix seçmək olmaz.',
  )
  @Satisfies(
    'isoDate',
    (value) => isIsoDate(value),
    'Tarix düzgün formatda deyil.',
  )
  date: string;

  @Transform(text)
  @Satisfies(
    'guests',
    (value) => isValidGuests(value),
    'Qonaq sayı 1–20 nəfər və ya VIP 10+ olmalıdır.',
  )
  guests: string;

  @Transform(text)
  @Satisfies(
    'openingHours',
    (value) => value >= '09:00' && value <= '23:59',
    'Rezervasiya saatı 09:00–23:59 aralığında olmalıdır.',
  )
  @Matches(/^([01]\d|2[0-3]):[0-5]\d$/, {
    message: 'Saat düzgün formatda deyil.',
  })
  time: string;

  @Transform((params) => (typeof params.value === 'string' ? params.value.trim() : ''))
  @Matches(/^(?:[^\0]){0,400}$/u, {
    message: 'Qeyd 400 simvoldan uzun ola bilməz.',
  })
  notes: string;
}
