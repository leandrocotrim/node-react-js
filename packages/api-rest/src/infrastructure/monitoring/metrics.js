/**
 * Prometheus metrics via prom-client.
 * Exposes default Node.js metrics + custom business metrics.
 */
const client = require('prom-client');

// Collect default metrics (CPU, memory, event loop lag…)
client.collectDefaultMetrics({ prefix: 'taskboard_rest_' });

const httpRequestDuration = new client.Histogram({
  name: 'taskboard_rest_http_duration_seconds',
  help: 'HTTP request duration in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5],
});

const tasksCreatedTotal = new client.Counter({
  name: 'taskboard_rest_tasks_created_total',
  help: 'Total number of tasks created',
});

const activeUsers = new client.Gauge({
  name: 'taskboard_rest_active_users',
  help: 'Number of users with active JWT sessions (approximation)',
});

const getMetrics = () => client.register.metrics();
const getContentType = () => client.register.contentType;

module.exports = { httpRequestDuration, tasksCreatedTotal, activeUsers, getMetrics, getContentType };
