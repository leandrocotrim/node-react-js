const { z } = require('zod');
const { Priority } = require('../types/domain');

const PriorityEnum = z.enum(Object.values(Priority));

const CreateTaskSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().max(2000).optional(),
  columnId: z.string().uuid(),
  assigneeId: z.string().uuid().optional(),
  priority: PriorityEnum.default(Priority.MEDIUM),
  dueDate: z.string().datetime().optional(),
  tags: z.array(z.string().max(50)).max(10).default([]),
});

const UpdateTaskSchema = CreateTaskSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  { message: 'At least one field must be provided for update' },
);

const TaskQuerySchema = z.object({
  columnId: z.string().uuid().optional(),
  assigneeId: z.string().uuid().optional(),
  priority: PriorityEnum.optional(),
  overdue: z.coerce.boolean().optional(),
  tags: z.array(z.string()).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sortBy: z.enum(['dueDate', 'priority', 'createdAt', 'title']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

module.exports = { CreateTaskSchema, UpdateTaskSchema, TaskQuerySchema };
