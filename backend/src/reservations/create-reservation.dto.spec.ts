import { createValidationPipe } from '../common/validation.pipe.js';
import { ApiException, type ApiErrorBody } from '../common/api-exception.js';
import { CreateReservationDto } from './create-reservation.dto.js';

const valid = {
  name: 'Aysel Məmmədova',
  phone: '+994501234567',
  date: '2027-01-02',
  guests: '4',
  time: '19:30',
};

const validate = (body: unknown): Promise<CreateReservationDto> =>
  createValidationPipe().transform(body, {
    type: 'body',
    metatype: CreateReservationDto,
  });

async function errorsFor(body: unknown) {
  try {
    await validate(body);
  } catch (error) {
    return ((error as ApiException).getResponse() as ApiErrorBody).errors;
  }
  return undefined;
}

describe('CreateReservationDto', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    // 1 January in UTC, already 2 January in Baku.
    vi.setSystemTime('2027-01-01T20:30:00Z');
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('trims the text and normalises the phone number', async () => {
    await expect(
      validate({
        ...valid,
        name: '  Aysel \t Məmmədova ',
        phone: ' 050 123-45-67 ',
        time: ' 19:30 ',
        notes: '  Pəncərə yanı  ',
      }),
    ).resolves.toEqual({ ...valid, notes: 'Pəncərə yanı' });
  });

  it.each(['+994 (50) 123-45-67', '994501234567', '0501234567', '501234567'])(
    'accepts the phone number %s',
    async (phone) => {
      await expect(validate({ ...valid, phone })).resolves.toMatchObject({
        phone: '+994501234567',
      });
    },
  );

  const phoneError = 'Düzgün Azərbaycan mobil nömrəsi daxil edin.';
  const nameError = 'Ad və soyad 2–80 simvol olmalıdır.';
  const dateFormat = 'Tarix düzgün formatda deyil.';
  const timeFormat = 'Saat düzgün formatda deyil.';
  const closed = 'Rezervasiya saatı 09:00–23:59 aralığında olmalıdır.';

  it.each([
    ['name', ' A ', nameError],
    ['name', 'a'.repeat(81), nameError],
    ['name', 'Ay\u0000sel', nameError],
    ['name', 42, nameError],
    ['phone', '12345', phoneError],
    ['phone', '+1 202 555 0100', phoneError],
    ['phone', undefined, phoneError],
    ['date', '2027-01-01', 'Keçmiş tarix seçmək olmaz.'],
    ['date', '2027-02-30', dateFormat],
    ['date', '02.01.2027', dateFormat],
    ['guests', '0', 'Qonaq sayı 1–20 nəfər və ya VIP 10+ olmalıdır.'],
    ['guests', '21', 'Qonaq sayı 1–20 nəfər və ya VIP 10+ olmalıdır.'],
    ['guests', 4, 'Qonaq sayı 1–20 nəfər və ya VIP 10+ olmalıdır.'],
    ['time', '08:59', closed],
    ['time', '24:00', timeFormat],
    ['time', '9:00', timeFormat],
  ])('rejects %s = %j', async (field, value, message) => {
    await expect(errorsFor({ ...valid, [field]: value })).resolves.toEqual({
      [field]: message,
    });
  });

  it.each(['1', '3', '8', '20', '10+'])('accepts guests %s', async (guests) => {
    await expect(validate({ ...valid, guests })).resolves.toMatchObject({ guests });
  });

  it.each(['09:00', '23:59'])('accepts the time %s', async (time) => {
    await expect(validate({ ...valid, time })).resolves.toMatchObject({ time });
  });

  it('accepts today in Baku', async () => {
    await expect(validate(valid)).resolves.toMatchObject({ date: valid.date });
  });

  it('reports every missing field', async () => {
    const errors = await errorsFor({});
    expect(Object.keys(errors ?? {}).sort()).toEqual([
      'date',
      'guests',
      'name',
      'phone',
      'time',
    ]);
  });

  it('treats a missing note as empty', async () => {
    await expect(validate(valid)).resolves.toMatchObject({ notes: '' });
  });

  it('rejects a note longer than 400 characters', async () => {
    await expect(errorsFor({ ...valid, notes: 'a'.repeat(401) })).resolves.toEqual({
      notes: 'Qeyd 400 simvoldan uzun ola bilməz.',
    });
  });

  it('rejects unknown fields', async () => {
    await expect(errorsFor({ ...valid, id: 'x' })).resolves.toEqual({
      id: 'Naməlum sahə.',
    });
  });

  it.each([[[]], [[valid]]])('rejects an array body', async (body) => {
    await expect(validate(body)).rejects.toBeInstanceOf(ApiException);
  });
});
