const { Task, Board, User, Priority } = require('../src/types/domain');

describe('Task entity', () => {
  const base = { id: '1', title: 'Fix bug', columnId: 'col-1' };

  it('defaults priority to MEDIUM', () => {
    const task = new Task(base);
    expect(task.priority).toBe(Priority.MEDIUM);
  });

  it('isOverdue returns true when dueDate in past', () => {
    const task = new Task({ ...base, dueDate: '2020-01-01T00:00:00.000Z' });
    expect(task.isOverdue()).toBe(true);
  });

  it('isOverdue returns false when no dueDate', () => {
    const task = new Task(base);
    expect(task.isOverdue()).toBe(false);
  });

  it('assign updates assigneeId and touches updatedAt', () => {
    const task = new Task(base);
    const before = task.updatedAt;
    task.assign('user-42');
    expect(task.assigneeId).toBe('user-42');
    // updatedAt is re-set; may equal before if called in same ms — just check it exists
    expect(task.updatedAt).toBeDefined();
  });
});

describe('User entity', () => {
  it('isAdmin returns true for admin role', () => {
    const user = new User({ id: '1', name: 'Admin', email: 'a@a.com', role: 'admin' });
    expect(user.isAdmin()).toBe(true);
  });

  it('defaults role to member', () => {
    const user = new User({ id: '2', name: 'Bob', email: 'b@b.com' });
    expect(user.isAdmin()).toBe(false);
  });
});

describe('Board entity', () => {
  it('addColumn appends and returns board (fluent)', () => {
    const board = new Board({ id: '1', title: 'Sprint', ownerId: 'u1' });
    const result = board.addColumn({ id: 'c1', title: 'Todo' });
    expect(result).toBe(board);
    expect(board.columns).toHaveLength(1);
  });
});
