/**
 * PATTERN: Builder (Creational)
 * Constructs complex Prisma query objects step-by-step with a fluent interface.
 * Avoids a massive parameter object passed to findAll.
 */
class TaskQueryBuilder {
  constructor() {
    this._where = {};
    this._orderBy = { createdAt: 'desc' };
    this._page = 1;
    this._limit = 20;
  }

  byColumn(columnId) {
    this._where.columnId = columnId;
    return this;
  }

  byAssignee(assigneeId) {
    this._where.assigneeId = assigneeId;
    return this;
  }

  byPriority(priority) {
    this._where.priority = priority;
    return this;
  }

  overdueOnly() {
    this._where.dueDate = { lt: new Date().toISOString() };
    return this;
  }

  withTags(tags) {
    if (tags && tags.length > 0) {
      this._where.tags = { hasSome: tags };
    }
    return this;
  }

  sortBy(field, direction = 'desc') {
    this._orderBy = { [field]: direction };
    return this;
  }

  paginate(page, limit) {
    this._page = Math.max(1, page);
    this._limit = Math.min(100, Math.max(1, limit));
    return this;
  }

  build() {
    return {
      where: this._where,
      orderBy: this._orderBy,
      skip: (this._page - 1) * this._limit,
      take: this._limit,
    };
  }
}

module.exports = { TaskQueryBuilder };
