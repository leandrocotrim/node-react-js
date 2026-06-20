/**
 * Apollo context factory.
 * Runs on every request: validates JWT, attaches user + dataloaders.
 * SOLID ISP: resolvers pick what they need from context, not a God object.
 */
const jwt = require('jsonwebtoken');
const { getPrismaClient } = require('../infrastructure/database/prisma');
const { createUserLoader } = require('../dataloaders/userLoader');

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-secret-change-in-production';

const buildContext = async ({ req }) => {
  const prisma = getPrismaClient();
  const loaders = { user: createUserLoader(prisma) };

  const authHeader = req?.headers?.authorization ?? '';
  if (!authHeader.startsWith('Bearer ')) {
    return { prisma, loaders, user: null };
  }

  try {
    const token = authHeader.slice(7);
    const payload = jwt.verify(token, JWT_SECRET);
    return { prisma, loaders, user: payload };
  } catch {
    return { prisma, loaders, user: null };
  }
};

/**
 * requireAuth: field-level authorization helper.
 * Usage: requireAuth(context) at the top of any resolver that needs authentication.
 */
const requireAuth = (context) => {
  if (!context.user) {
    const err = new Error('Unauthorized');
    err.extensions = { code: 'UNAUTHENTICATED' };
    throw err;
  }
  return context.user;
};

const requireAdmin = (context) => {
  const user = requireAuth(context);
  if (user.role !== 'admin') {
    const err = new Error('Forbidden');
    err.extensions = { code: 'FORBIDDEN' };
    throw err;
  }
  return user;
};

module.exports = { buildContext, requireAuth, requireAdmin };
