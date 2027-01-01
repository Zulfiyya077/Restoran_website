import {
  HttpStatus,
  ValidationPipe,
  type ValidationError,
} from '@nestjs/common';
import { ApiException, type FieldErrors } from './api-exception.js';

export function createValidationPipe() {
  return new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    // Without this a JSON array would skip validation altogether.
    forbidUnknownValues: true,
    stopAtFirstError: true,
    exceptionFactory: (errors) =>
      new ApiException(
        HttpStatus.BAD_REQUEST,
        'Formada səhv var. Zəhmət olmasa sahələri yoxlayın.',
        { errors: toFieldErrors(errors) },
      ),
  });
}

function toFieldErrors(errors: ValidationError[]): FieldErrors {
  const fields: FieldErrors = {};
  for (const { property, constraints } of errors) {
    if (property && constraints) {
      fields[property] = constraints.whitelistValidation
        ? 'Naməlum sahə.'
        : Object.values(constraints)[0];
    }
  }
  return fields;
}
