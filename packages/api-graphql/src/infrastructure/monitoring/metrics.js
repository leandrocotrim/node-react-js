const client = require('prom-client');

client.collectDefaultMetrics({ prefix: 'taskboard_graphql_' });

const graphqlOperationDuration = new client.Histogram({
  name: 'taskboard_graphql_operation_duration_seconds',
  help: 'GraphQL operation duration in seconds',
  labelNames: ['operation_type', 'operation_name'],
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1],
});

const getMetrics = () => client.register.metrics();
const getContentType = () => client.register.contentType;

module.exports = { graphqlOperationDuration, getMetrics, getContentType };
