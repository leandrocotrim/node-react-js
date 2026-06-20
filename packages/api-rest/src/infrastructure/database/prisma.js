/**
 * PATTERN: Singleton
 * One PrismaClient instance per process. Prevents connection pool exhaustion.
 * In Node.js modules are cached after first require(), so this is effectively a Singleton.
 */
const { PrismaClient } = require('@prisma/client');
const { logger } = require('../logging/logger');

let instance = null;

const getPrismaClient = () => {
  if (!instance) {
    instance = new PrismaClient({
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'error' },
      ],
    });

    instance.$on('error', (e) => logger.error({ err: e }, 'Prisma error'));
  }
  return instance;
};

const disconnectPrisma = async () => {
  if (instance) {
    await instance.$disconnect();
    instance = null;
  }
};

module.exports = { getPrismaClient, disconnectPrisma };
