const { requireAuth } = require('../../context');

const boardQueries = {
  boards: async (_parent, _args, context) => {
    const user = requireAuth(context);
    return context.prisma.board.findMany({ where: { ownerId: user.sub } });
  },

  board: async (_parent, { id }, context) => {
    requireAuth(context);
    return context.prisma.board.findUnique({
      where: { id },
      include: { columns: { include: { tasks: true }, orderBy: { position: 'asc' } } },
    });
  },
};

module.exports = { boardQueries };
