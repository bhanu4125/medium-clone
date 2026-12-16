import type { CorsOptions } from 'cors';

export function buildCorsOptions(allowedOrigin: string): CorsOptions {
  return {
    origin: allowedOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  };
}
