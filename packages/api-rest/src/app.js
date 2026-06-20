const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const pinoHttp = require('pino-http');
const { logger } = require('./infrastructure/logging/logger');
const { responseDecorator } = require('./interfaces/http/middleware/responseDecorator.middleware');
const { errorMiddleware } = require('./interfaces/http/middleware/error.middleware');
const { getMetrics, getContentType } = require('./infrastructure/monitoring/metrics');
const v1Routes = require('./interfaces/http/routes/v1');

const app = express();

// Security headers
app.use(helmet());
// CORS — in production restrict origins
app.use(cors());
// Structured HTTP request logging (pino-http)
app.use(pinoHttp({ logger }));
// Parse JSON bodies
app.use(express.json());
// PATTERN: Decorator — wrap all responses with metadata
app.use(responseDecorator);

// Health check — 12-factor: no auth required, fast
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'api-rest' });
});

// Prometheus metrics endpoint
app.get('/metrics', async (_req, res) => {
  res.set('Content-Type', getContentType());
  res.end(await getMetrics());
});

// Versioned API routes
app.use('/api/v1', v1Routes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// PATTERN: Chain of Responsibility — terminal error handler
app.use(errorMiddleware);

module.exports = { app };
