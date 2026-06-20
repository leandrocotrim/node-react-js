const { z } = require('zod');
const { validate, validateOrThrow } = require('../src/utils/validation');

const schema = z.object({ name: z.string().min(2), age: z.number().int().min(0) });

describe('validate', () => {
  it('returns success + parsed data on valid input', () => {
    const result = validate(schema, { name: 'Alice', age: 30 });
    expect(result.success).toBe(true);
    expect(result.data).toEqual({ name: 'Alice', age: 30 });
  });

  it('returns success: false with field errors on invalid input', () => {
    const result = validate(schema, { name: 'X', age: -1 });
    expect(result.success).toBe(false);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'name' }),
        expect.objectContaining({ field: 'age' }),
      ]),
    );
  });
});

describe('validateOrThrow', () => {
  it('returns parsed data on valid input', () => {
    expect(validateOrThrow(schema, { name: 'Bob', age: 25 })).toEqual({ name: 'Bob', age: 25 });
  });

  it('throws with code VALIDATION_ERROR on invalid input', () => {
    expect(() => validateOrThrow(schema, { name: 'X' })).toThrow(
      expect.objectContaining({ code: 'VALIDATION_ERROR' }),
    );
  });
});
