const { ISortStrategy } = require('./ISortStrategy');
const { Priority } = require('@taskboard/shared');

// Priority weight — higher = more urgent
const WEIGHTS = { [Priority.URGENT]: 4, [Priority.HIGH]: 3, [Priority.MEDIUM]: 2, [Priority.LOW]: 1 };

class SortByPriority extends ISortStrategy {
  sort(tasks) {
    return [...tasks].sort((a, b) => (WEIGHTS[b.priority] ?? 0) - (WEIGHTS[a.priority] ?? 0));
  }
}

module.exports = { SortByPriority };
