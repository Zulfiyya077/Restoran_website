import { Controller, Get, HttpStatus } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ApiException } from '../common/api-exception.js';

@Controller('health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async check() {
    try {
      await this.dataSource.query('SELECT 1');
    } catch (cause) {
      throw new ApiException(
        HttpStatus.SERVICE_UNAVAILABLE,
        'Verilənlər bazası əlçatan deyil.',
        { cause },
      );
    }
    return { ok: true };
  }
}
