const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const express = require('express');
const { createServer } = require('http');
const { WebSocketServer } = require('ws');
const { useServer } = require('graphql-ws/lib/use/ws');
const { schema } = require('./schema');
const { buildContext } = require('./context');
const { logger } = require('./infrastructure/logging/logger');
const { getMetrics, getContentType } = require('./infrastructure/monitoring/metrics');

const createApp = async () => {
  const app = express();
  app.use(express.json());

  const httpServer = createServer(app);

  // WebSocket server for subscriptions
  const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' });
  const serverCleanup = useServer(
    {
      schema,
      context: (ctx) => buildContext({ req: ctx.extra.request }),
    },
    wsServer,
  );

  const apolloServer = new ApolloServer({
    schema,
    plugins: [
      // Graceful shutdown: wait for in-flight operations
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose();
            },
          };
        },
      },
    ],
    formatError: (formattedError, error) => {
      logger.error({ err: error }, 'GraphQL error');
      return formattedError;
    },
  });

  await apolloServer.start();

  // Health check
  app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'api-graphql' }));

  // Prometheus metrics
  app.get('/metrics', async (_req, res) => {
    res.set('Content-Type', getContentType());
    res.end(await getMetrics());
  });

  app.use('/graphql', expressMiddleware(apolloServer, { context: buildContext }));

  return { app, httpServer, apolloServer };
};

module.exports = { createApp };
