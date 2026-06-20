// Singleton — same pattern as api-rest, shared for consistency demonstration
const { PrismaClient } = require('@prisma/client');

let instance = null;

const getPrismaClient = () => {
  if (!instance) instance = new PrismaClient();
  return instance;
};

module.exports = { getPrismaClient };
