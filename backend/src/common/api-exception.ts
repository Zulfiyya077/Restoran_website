import { HttpException, type HttpExceptionOptions } from '@nestjs/common';

export type FieldErrors = Record<string, string>;

export type ApiErrorBody = {
  ok: false;
  error: string;
  errors?: FieldErrors;
};

/** An error whose text is meant to be shown to the site visitor. */
export class ApiException extends HttpException {
  constructor(
    status: number,
    error: string,
    options: HttpExceptionOptions & { errors?: FieldErrors } = {},
  ) {
    const { errors, ...rest } = options;
    const body: ApiErrorBody = { ok: false, error, ...(errors && { errors }) };
    super(body, status, rest);
  }
}
