/**
 * PATTERN: Chain of Responsibility — validation link.
 * Validates req.body against a Zod schema before reaching the controller.
 */
const { validate } = require('@taskboard/shared').utils;

const validateBody = (schema) => (req, res, next) => {
  const result = validate(schema, req.body);
  if (!result.success) {
    return res.status(422).json({ error: 'Validation failed', details: result.errors });
  }
  req.body = result.data; // replace with parsed/coerced data
  return next();
};

const validateQuery = (schema) => (req, res, next) => {
  const result = validate(schema, req.query);
  if (!result.success) {
    return res.status(422).json({ error: 'Validation failed', details: result.errors });
  }
  req.query = result.data;
  return next();
};

module.exports = { validateBody, validateQuery };
