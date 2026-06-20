const { SortByDueDate } = require('../../src/application/strategies/SortByDueDate');
const { SortByPriority } = require('../../src/application/strategies/SortByPriority');

const tasks = [
  { id: '1', title: 'A', priority: 'low', dueDate: '2025-06-10T00:00:00.000Z' },
  { id: '2', title: 'B', priority: 'urgent', dueDate: '2025-06-01T00:00:00.000Z' },
  { id: '3', title: 'C', priority: 'high', dueDate: null },
  { id: '4', title: 'D', priority: 'medium', dueDate: '2025-06-05T00:00:00.000Z' },
];

describe('SortByDueDate', () => {
  it('sorts ascending by dueDate, nulls last', () => {
    const sorted = new SortByDueDate('asc').sort(tasks);
    expect(sorted[0].id).toBe('2'); // earliest date
    expect(sorted[sorted.length - 1].id).toBe('3'); // null dueDate last
  });

  it('does not mutate original array', () => {
    const original = [...tasks];
    new SortByDueDate('asc').sort(tasks);
    expect(tasks).toEqual(original);
  });
});

describe('SortByPriority', () => {
  it('sorts urgent first', () => {
    const sorted = new SortByPriority().sort(tasks);
    expect(sorted[0].priority).toBe('urgent');
    expect(sorted[sorted.length - 1].priority).toBe('low');
  });

  it('does not mutate original array', () => {
    const original = [...tasks];
    new SortByPriority().sort(tasks);
    expect(tasks).toEqual(original);
  });
});
