import { plainToInstance, Transform, Type } from 'class-transformer';
import { IsInt, IsOptional, Matches, Min, validateSync } from 'class-validator';

export class Env {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  PORT: number = 4000;

  @Matches(/^postgres(ql)?:\/\//, {
    message: 'DATABASE_URL must be a postgres:// URL',
  })
  DATABASE_URL: string;

  @Transform(({ value }: { value: unknown }) =>
    String(value)
      .split(',')
      .map((origin) => origin.trim()),
  )
  @Matches(/^https?:\/\/[^/*]+$/, {
    each: true,
    message: 'CORS_ORIGIN must list origins such as https://example.com',
  })
  CORS_ORIGIN: string[] = ['http://localhost:3000'];

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @IsOptional()
  TRUST_PROXY_HOPS: number = 0;
}

export function validateEnv(raw: Record<string, unknown>): Env {
  const env = plainToInstance(Env, raw, { exposeDefaultValues: true });
  const errors = validateSync(env);
  if (errors.length > 0) {
    const reasons = errors.flatMap((error) =>
      Object.values(error.constraints ?? {}),
    );
    throw new Error(`Invalid environment: ${reasons.join('; ')}`);
  }
  return env;
}
