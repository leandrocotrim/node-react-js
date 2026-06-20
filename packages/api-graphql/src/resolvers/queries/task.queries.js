const { requireAuth } = require('../../context');

const taskQueries = {
  tasks: async (_parent, { columnId, assigneeId, priority, page, limit }, context) => {
    requireAuth(context);
    const where = {
      ...(columnId && { columnId }),
      ...(assigneeId && { assigneeId }),
      ...(priority && { priority: priority.toLowerCase() }),
    };
    const [items, total] = await Promise.all([
      context.prisma.task.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      context.prisma.task.count({ where }),
    ]);
    return { items, total, page, limit };
  },

  task: async (_parent, { id }, context) => {
    requireAuth(context);
    return context.prisma.task.findUnique({ where: { id } });
  },
};

module.exports = { taskQueries };
