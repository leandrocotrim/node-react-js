const { ISortStrategy } = require('./ISortStrategy');

class SortByDueDate extends ISortStrategy {
  constructor(direction = 'asc') {
    super();
    this.direction = direction;
  }

  sort(tasks) {
    return [...tasks].sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      const diff = new Date(a.dueDate) - new Date(b.dueDate);
      return this.direction === 'asc' ? diff : -diff;
    });
  }
}

module.exports = { SortByDueDate };
