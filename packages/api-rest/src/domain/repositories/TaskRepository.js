/**
 * PATTERN: Repository
 * Abstracts all Prisma/DB calls for Task domain.
 * Services never import @prisma/client directly.
 */
const { IRepository } = require('./IRepository');
const { getPrismaClient } = require('../../infrastructure/database/prisma');

class TaskRepository extends IRepository {
  constructor() {
    super();
    this.db = getPrismaClient();
  }

  async findById(id) {
    return this.db.task.findUnique({ where: { id } });
  }

  async findAll({ columnId, assigneeId, priority, page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc' } = {}) {
    const where = {
      ...(columnId && { columnId }),
      ...(assigneeId && { assigneeId }),
      ...(priority && { priority }),
    };
    const [items, total] = await Promise.all([
      this.db.task.findMany({
        where,
        orderBy: { [sortBy]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.db.task.count({ where }),
    ]);
    return { items, total, page, limit };
  }

  async create(data) {
    return this.db.task.create({ data });
  }

  async update(id, data) {
    return this.db.task.update({ where: { id }, data });
  }

  async delete(id) {
    return this.db.task.delete({ where: { id } });
  }
}

module.exports = { TaskRepository };
