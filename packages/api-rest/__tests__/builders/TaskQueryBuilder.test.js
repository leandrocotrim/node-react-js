const { TaskQueryBuilder } = require('../../src/application/builders/TaskQueryBuilder');

describe('TaskQueryBuilder', () => {
  it('builds minimal query with defaults', () => {
    const query = new TaskQueryBuilder().build();
    expect(query.where).toEqual({});
    expect(query.orderBy).toEqual({ createdAt: 'desc' });
    expect(query.skip).toBe(0);
    expect(query.take).toBe(20);
  });

  it('builds full query with all filters', () => {
    const query = new TaskQueryBuilder()
      .byColumn('col-1')
      .byAssignee('user-1')
      .byPriority('high')
      .overdueOnly()
      .withTags(['bug', 'backend'])
      .sortBy('dueDate', 'asc')
      .paginate(2, 10)
      .build();

    expect(query.where.columnId).toBe('col-1');
    expect(query.where.assigneeId).toBe('user-1');
    expect(query.where.priority).toBe('high');
    expect(query.where.dueDate).toBeDefined(); // overdueOnly sets dueDate filter
    expect(query.where.tags).toEqual({ hasSome: ['bug', 'backend'] });
    expect(query.orderBy).toEqual({ dueDate: 'asc' });
    expect(query.skip).toBe(10); // page 2, limit 10
    expect(query.take).toBe(10);
  });

  it('clamps limit to max 100', () => {
    const query = new TaskQueryBuilder().paginate(1, 999).build();
    expect(query.take).toBe(100);
  });

  it('ignores empty tags array', () => {
    const query = new TaskQueryBuilder().withTags([]).build();
    expect(query.where.tags).toBeUndefined();
  });
});
