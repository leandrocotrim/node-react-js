/**
 * 12-factor Factor XI: logs as event streams (stdout only).
 * pino: structured JSON logging, fast, no file transports.
 */
const pino = require('pino');
const { config } = require('../../config');

const logger = pino({
  level: config.nodeEnv === 'test' ? 'silent' : 'info',
  ...(config.nodeEnv === 'development' && {
    transport: { target: 'pino-pretty', options: { colorize: true } },
  }),
});

module.exports = { logger };
