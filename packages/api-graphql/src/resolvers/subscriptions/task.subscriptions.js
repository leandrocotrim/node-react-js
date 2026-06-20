/**
 * GraphQL Subscriptions over WebSocket (graphql-ws).
 * Clients subscribe to taskUpdated(boardId) to get real-time task changes.
 */
const { withFilter } = require('graphql-subscriptions');
const { pubsub, TASK_UPDATED } = require('../mutations/task.mutations');

const taskSubscriptions = {
  taskUpdated: {
    subscribe: withFilter(
      () => pubsub.asyncIterator([TASK_UPDATED]),
      // Filter: only forward events for the subscribed boardId
      async (payload, variables, context) => {
        if (!context.user) return false;
        if (!variables.boardId) return true;
        // Verify the task belongs to the requested board via its column
        return payload.taskUpdated.boardId === variables.boardId;
      },
    ),
  },
};

module.exports = { taskSubscriptions };
