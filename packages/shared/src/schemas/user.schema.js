const { z } = require('zod');

const RegisterSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const UpdateUserSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().optional(),
}).refine((d) => Object.keys(d).length > 0, { message: 'At least one field required' });

module.exports = { RegisterSchema, LoginSchema, UpdateUserSchema };
