const { v4: uuidv4 } = require('uuid');
const { requireAuth } = require('../../context');
const { PubSub } = require('graphql-subscriptions');

const pubsub = new PubSub();
const TASK_UPDATED = 'TASK_UPDATED';

const taskMutations = {
  createTask: async (_parent, { input }, context) => {
    requireAuth(context);
    const task = await context.prisma.task.create({
      data: { id: uuidv4(), ...input, priority: input.priority?.toLowerCase() ?? 'medium' },
    });
    pubsub.publish(TASK_UPDATED, { taskUpdated: task, boardId: null });
    return task;
  },

  updateTask: async (_parent, { id, input }, context) => {
    requireAuth(context);
    const task = await context.prisma.task.update({
      where: { id },
      data: { ...input, ...(input.priority && { priority: input.priority.toLowerCase() }) },
    });
    pubsub.publish(TASK_UPDATED, { taskUpdated: task });
    return task;
  },

  deleteTask: async (_parent, { id }, context) => {
    requireAuth(context);
    await context.prisma.task.delete({ where: { id } });
    return true;
  },
};

module.exports = { taskMutations, pubsub, TASK_UPDATED };
