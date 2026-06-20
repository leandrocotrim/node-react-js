/**
 * 12-factor Factor III: all config from environment variables.
 * Fail fast at startup if required vars are missing.
 */
const required = (key) => {
  const value = process.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
};

const optional = (key, defaultValue = '') => process.env[key] ?? defaultValue;

const config = {
  port: Number(optional('API_REST_PORT', '3001')),
  nodeEnv: optional('NODE_ENV', 'development'),
  database: {
    url: optional('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/taskboard'),
  },
  jwt: {
    secret: optional('JWT_SECRET', 'dev-secret-change-in-production'),
    expiresIn: optional('JWT_EXPIRES_IN', '7d'),
  },
  sentry: {
    dsn: optional('SENTRY_DSN'),
  },
  bcrypt: {
    saltRounds: Number(optional('BCRYPT_SALT_ROUNDS', '10')),
  },
};

module.exports = { config, required, optional };
