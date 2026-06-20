/**
 * Entry point — 12-factor: bind to PORT from env, log to stdout.
 */
const { app } = require('./app');
const { config } = require('./config');
const { logger } = require('./infrastructure/logging/logger');
const { disconnectPrisma } = require('./infrastructure/database/prisma');
const { domainEvents, EVENTS } = require('./infrastructure/events/eventEmitter');
const { NotificationFactory } = require('./domain/notifications/NotificationFactory');

// PATTERN: Observer — register domain event listeners at startup
domainEvents.on(EVENTS.TASK_ASSIGNED, async ({ task, assigneeId }) => {
  const notification = NotificationFactory.create('in-app', {
    userId: assigneeId,
    message: `You were assigned to task: "${task.title}"`,
  });
  await notification.send().catch((err) => logger.error({ err }, 'Notification send failed'));
});

const server = app.listen(config.port, () => {
  logger.info({ port: config.port, env: config.nodeEnv }, 'REST API started');
});

// Graceful shutdown — 12-factor Factor IX
const shutdown = async (signal) => {
  logger.info({ signal }, 'Shutting down...');
  server.close(async () => {
    await disconnectPrisma();
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
