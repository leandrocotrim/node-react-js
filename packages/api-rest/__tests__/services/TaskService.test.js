/**
 * Unit tests for TaskService.
 * Repository is mocked (DIP pays off here — easy to inject a test double).
 * Tests verify BEHAVIOR: given input → expected output/side-effect.
 */
const { TaskService } = require('../../src/application/services/TaskService');

// Stub repository — isolates service from database
const makeRepoStub = (overrides = {}) => ({
  findById: jest.fn(),
  findAll: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  ...overrides,
});

// Silence metrics/events in tests
jest.mock('../../src/infrastructure/monitoring/metrics', () => ({
  tasksCreatedTotal: { inc: jest.fn() },
}));
jest.mock('../../src/infrastructure/events/eventEmitter', () => ({
  domainEvents: { emit: jest.fn() },
  EVENTS: { TASK_CREATED: 'task:created', TASK_ASSIGNED: 'task:assigned' },
}));

describe('TaskService.getById', () => {
  it('returns task when found', async () => {
    const task = { id: '1', title: 'Write tests' };
    const repo = makeRepoStub({ findById: jest.fn().mockResolvedValue(task) });
    const service = new TaskService(repo);
    await expect(service.getById('1')).resolves.toEqual(task);
  });

  it('throws NOT_FOUND when task does not exist', async () => {
    const repo = makeRepoStub({ findById: jest.fn().mockResolvedValue(null) });
    const service = new TaskService(repo);
    await expect(service.getById('999')).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });
});

describe('TaskService.create', () => {
  it('creates task and increments metric', async () => {
    const { tasksCreatedTotal } = require('../../src/infrastructure/monitoring/metrics');
    const input = { title: 'New Task', columnId: 'col-1' };
    const saved = { id: 'uuid-123', ...input };
    const repo = makeRepoStub({ create: jest.fn().mockResolvedValue(saved) });
    const service = new TaskService(repo);

    const result = await service.create(input);

    expect(result.title).toBe('New Task');
    expect(tasksCreatedTotal.inc).toHaveBeenCalledTimes(1);
    expect(repo.create).toHaveBeenCalledWith(expect.objectContaining({ title: 'New Task' }));
  });
});

describe('TaskService.update', () => {
  it('throws NOT_FOUND when updating non-existent task', async () => {
    const repo = makeRepoStub({ findById: jest.fn().mockResolvedValue(null) });
    const service = new TaskService(repo);
    await expect(service.update('missing', { title: 'x' })).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('emits TASK_ASSIGNED event when assigneeId changes', async () => {
    const { domainEvents, EVENTS } = require('../../src/infrastructure/events/eventEmitter');
    const existing = { id: '1', title: 'Task' };
    const updated = { ...existing, assigneeId: 'user-42' };
    const repo = makeRepoStub({
      findById: jest.fn().mockResolvedValue(existing),
      update: jest.fn().mockResolvedValue(updated),
    });
    const service = new TaskService(repo);
    await service.update('1', { assigneeId: 'user-42' });
    expect(domainEvents.emit).toHaveBeenCalledWith(EVENTS.TASK_ASSIGNED, expect.objectContaining({ assigneeId: 'user-42' }));
  });
});

describe('TaskService.delete', () => {
  it('deletes existing task', async () => {
    const task = { id: '1', title: 'Old Task' };
    const repo = makeRepoStub({
      findById: jest.fn().mockResolvedValue(task),
      delete: jest.fn().mockResolvedValue(task),
    });
    const service = new TaskService(repo);
    await expect(service.delete('1')).resolves.toEqual(task);
    expect(repo.delete).toHaveBeenCalledWith('1');
  });
});
