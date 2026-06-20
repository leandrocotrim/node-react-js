/**
 * Tests for task resolvers.
 * Context is stubbed — prisma is a mock, no real DB required.
 */
const { taskQueries } = require('../../src/resolvers/queries/task.queries');
const { taskMutations } = require('../../src/resolvers/mutations/task.mutations');

const makeContext = (overrides = {}) => ({
  user: { sub: 'user-1', role: 'member' },
  prisma: {
    task: {
      findMany: jest.fn().mockResolvedValue([]),
      count: jest.fn().mockResolvedValue(0),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  },
  loaders: { user: { load: jest.fn() } },
  ...overrides,
});

describe('Query.tasks', () => {
  it('calls prisma.task.findMany with correct pagination', async () => {
    const context = makeContext();
    await taskQueries.tasks(null, { page: 2, limit: 10 }, context);
    expect(context.prisma.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ skip: 10, take: 10 }),
    );
  });

  it('throws UNAUTHENTICATED when no user in context', async () => {
    const context = makeContext({ user: null });
    await expect(taskQueries.tasks(null, { page: 1, limit: 20 }, context)).rejects.toThrow('Unauthorized');
  });
});

describe('Query.task', () => {
  it('returns null for missing task', async () => {
    const context = makeContext();
    context.prisma.task.findUnique.mockResolvedValue(null);
    const result = await taskQueries.task(null, { id: 'missing' }, context);
    expect(result).toBeNull();
  });
});

describe('Mutation.createTask', () => {
  it('creates task and returns it', async () => {
    const input = { title: 'New Task', columnId: 'col-1' };
    const created = { id: 'uuid-1', ...input, priority: 'medium' };
    const context = makeContext();
    context.prisma.task.create.mockResolvedValue(created);

    const result = await taskMutations.createTask(null, { input }, context);
    expect(result.title).toBe('New Task');
    expect(context.prisma.task.create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ title: 'New Task' }) }),
    );
  });
});

describe('Mutation.deleteTask', () => {
  it('returns true on successful deletion', async () => {
    const context = makeContext();
    context.prisma.task.delete.mockResolvedValue({});
    const result = await taskMutations.deleteTask(null, { id: 'task-1' }, context);
    expect(result).toBe(true);
  });
});
