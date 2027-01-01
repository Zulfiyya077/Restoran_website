import {
  Catch,
  HttpException,
  HttpStatus,
  Logger,
  type ArgumentsHost,
  type ExceptionFilter,
} from '@nestjs/common';
import type { Response } from 'express';
import { ApiException } from './api-exception.js';

const MESSAGES: Record<number, string> = {
  [HttpStatus.NOT_FOUND]: 'Tapılmadı.',
  [HttpStatus.PAYLOAD_TOO_LARGE]: 'Sorğu çox böyükdür.',
  [HttpStatus.TOO_MANY_REQUESTS]:
    'Çox sayda sorğu göndərildi. Bir az sonra yenidən cəhd edin.',
};

/** Gives every error the `{ ok: false, error, errors? }` shape the site expects. */
@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    const status =
      exception instanceof HttpException ? exception.getStatus() : 500;

    if (status >= 500) {
      const source =
        exception instanceof HttpException && exception.cause
          ? exception.cause
          : exception;
      // Only the stack: database errors also carry the query parameters,
      // which would put guest names and phone numbers in the logs.
      this.logger.error(source instanceof Error ? source.stack : source);
    }

    response
      .status(status)
      .json(
        exception instanceof ApiException
          ? exception.getResponse()
          : { ok: false, error: messageFor(status, exception) },
      );
  }
}

function messageFor(status: number, exception: unknown): string {
  if (
    exception instanceof HttpException &&
    exception.cause instanceof SyntaxError
  ) {
    return 'Sorğu JSON formatında olmalıdır.';
  }
  return (
    MESSAGES[status] ??
    (status < 500 ? 'Sorğu düzgün deyil.' : 'Serverdə xəta baş verdi.')
  );
}
