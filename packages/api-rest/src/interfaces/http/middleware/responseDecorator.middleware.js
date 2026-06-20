/**
 * PATTERN: Decorator (Structural)
 * Wraps every response with metadata (requestId, timing) without changing controllers.
 * Controllers call res.json(data) as usual; this decorator enriches it transparently.
 */
const { v4: uuidv4 } = require('uuid');
const { httpRequestDuration } = require('../../../infrastructure/monitoring/metrics');

const responseDecorator = (req, res, next) => {
  const requestId = uuidv4();
  const startTime = process.hrtime.bigint();

  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  const originalJson = res.json.bind(res);

  res.json = (body) => {
    const durationNs = Number(process.hrtime.bigint() - startTime);
    const durationSec = durationNs / 1e9;

    // Prometheus: record HTTP duration
    httpRequestDuration.observe(
      { method: req.method, route: req.route?.path ?? req.path, status_code: res.statusCode },
      durationSec,
    );

    // Wrap response in envelope
    const envelope = {
      data: body,
      meta: { requestId, durationMs: Math.round(durationNs / 1e6) },
    };
    return originalJson(envelope);
  };

  next();
};

module.exports = { responseDecorator };
