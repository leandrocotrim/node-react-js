/**
 * SOLID ISP: resolvers are split by domain (Query/Mutation/Subscription),
 * not one giant resolver object.
 */
const { taskQueries } = require('./queries/task.queries');
const { boardQueries } = require('./queries/board.queries');
const { taskMutations } = require('./mutations/task.mutations');
const { boardMutations } = require('./mutations/board.mutations');
const { taskSubscriptions } = require('./subscriptions/task.subscriptions');

const resolvers = {
  Query: {
    ...taskQueries,
    ...boardQueries,
    me: async (_parent, _args, context) => {
      if (!context.user) return null;
      return context.prisma.user.findUnique({ where: { id: context.user.sub } });
    },
    user: async (_parent, { id }, context) => {
      const { requireAdmin } = require('../context');
      requireAdmin(context); // Field-level authorization demo
      return context.prisma.user.findUnique({ where: { id } });
    },
  },
  Mutation: {
    ...taskMutations,
    ...boardMutations,
  },
  Subscription: {
    ...taskSubscriptions,
  },
  // Type resolvers
  Task: {
    // DataLoader usage: resolves assignee without N+1
    assignee: (task, _args, context) =>
      task.assigneeId ? context.loaders.user.load(task.assigneeId) : null,
    // Computed field
    isOverdue: (task) => {
      if (!task.dueDate) return false;
      return new Date(task.dueDate) < new Date();
    },
    priority: (task) => task.priority?.toUpperCase() ?? 'MEDIUM',
  },
  Board: {
    owner: (board, _args, context) => context.loaders.user.load(board.ownerId),
  },
};

module.exports = { resolvers };
