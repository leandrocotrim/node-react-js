const { createApp } = require('./server');
const { logger } = require('./infrastructure/logging/logger');

const PORT = Number(process.env.API_GRAPHQL_PORT ?? 4001);

(async () => {
  const { httpServer } = await createApp();
  httpServer.listen(PORT, () => {
    logger.info({ port: PORT, endpoint: `http://localhost:${PORT}/graphql` }, 'GraphQL API started');
  });
})();
