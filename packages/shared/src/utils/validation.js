/**
 * Validation helpers — thin wrappers over Zod with consistent error shape.
 * SRP: this module only validates; it does not throw HTTP errors.
 */

/**
 * validate: parses data against a Zod schema.
 * Returns { success, data } or { success: false, errors }.
 */
const validate = (schema, data) => {
  const result = schema.safeParse(data);
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    errors: result.error.errors.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    })),
  };
};

/**
 * validateOrThrow: like validate but throws a structured error on failure.
 * Use at service boundaries where upstream code handles exceptions.
 */
const validateOrThrow = (schema, data) => {
  const result = validate(schema, data);
  if (!result.success) {
    const err = new Error('Validation failed');
    err.code = 'VALIDATION_ERROR';
    err.errors = result.errors;
    throw err;
  }
  return result.data;
};

module.exports = { validate, validateOrThrow };
