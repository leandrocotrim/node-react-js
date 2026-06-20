/**
 * PATTERN: Chain of Responsibility — terminal error handler.
 * All unhandled errors bubble here. Maps error codes to HTTP status codes.
 */
const { logger } = require('../../../infrastructure/logging/logger');

const CODE_TO_STATUS = {
  NOT_FOUND: 404,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  CONFLICT: 409,
  VALIDATION_ERROR: 422,
};

// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, _next) => {
  const status = CODE_TO_STATUS[err.code] ?? 500;
  const isServerError = status >= 500;

  if (isServerError) {
    logger.error({ err, requestId: req.requestId }, 'Unhandled server error');
  }

  return res.status(status).json({
    error: err.message,
    ...(err.errors && { details: err.errors }),
    ...(process.env.NODE_ENV !== 'production' && isServerError && { stack: err.stack }),
  });
};

module.exports = { errorMiddleware };
