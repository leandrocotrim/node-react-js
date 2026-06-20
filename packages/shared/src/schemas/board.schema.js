const { z } = require('zod');

const CreateBoardSchema = z.object({
  title: z.string().min(1).max(255),
});

const UpdateBoardSchema = CreateBoardSchema.partial().refine(
  (d) => Object.keys(d).length > 0,
  { message: 'At least one field required' },
);

const CreateColumnSchema = z.object({
  title: z.string().min(1).max(255),
  boardId: z.string().uuid(),
  position: z.number().int().min(0).default(0),
});

module.exports = { CreateBoardSchema, UpdateBoardSchema, CreateColumnSchema };
