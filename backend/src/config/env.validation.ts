const ALLOWED_ENVS = ['development', 'test', 'production'] as const;

export function validateEnv(config: Record<string, unknown>): Record<string, unknown> {
  const nodeEnv = String(config.NODE_ENV ?? 'development');
  if (!ALLOWED_ENVS.includes(nodeEnv as (typeof ALLOWED_ENVS)[number])) {
    throw new Error(`Invalid NODE_ENV: ${nodeEnv}. Expected one of ${ALLOWED_ENVS.join(', ')}.`);
  }

  const port = Number(config.PORT ?? 3001);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`Invalid PORT: ${String(config.PORT)}`);
  }

  if (!config.DATABASE_URL || typeof config.DATABASE_URL !== 'string') {
    throw new Error('Missing required environment variable: DATABASE_URL');
  }

  return {
    ...config,
    NODE_ENV: nodeEnv,
    PORT: port,
  };
}
