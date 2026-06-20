const { v4: uuidv4 } = require('uuid');
const { requireAuth } = require('../../context');

const boardMutations = {
  createBoard: async (_parent, { input }, context) => {
    const user = requireAuth(context);
    return context.prisma.board.create({
      data: { id: uuidv4(), title: input.title, ownerId: user.sub },
    });
  },

  updateBoard: async (_parent, { id, input }, context) => {
    const user = requireAuth(context);
    const board = await context.prisma.board.findUnique({ where: { id } });
    if (!board) throw new Error('Board not found');
    if (board.ownerId !== user.sub) {
      const err = new Error('Forbidden');
      err.extensions = { code: 'FORBIDDEN' };
      throw err;
    }
    return context.prisma.board.update({ where: { id }, data: input });
  },

  deleteBoard: async (_parent, { id }, context) => {
    const user = requireAuth(context);
    const board = await context.prisma.board.findUnique({ where: { id } });
    if (!board) throw new Error('Board not found');
    if (board.ownerId !== user.sub) {
      const err = new Error('Forbidden');
      err.extensions = { code: 'FORBIDDEN' };
      throw err;
    }
    await context.prisma.board.delete({ where: { id } });
    return true;
  },
};

module.exports = { boardMutations };
