const { IRepository } = require('./IRepository');
const { getPrismaClient } = require('../../infrastructure/database/prisma');

class BoardRepository extends IRepository {
  constructor() {
    super();
    this.db = getPrismaClient();
  }

  async findById(id) {
    return this.db.board.findUnique({
      where: { id },
      include: { columns: { include: { tasks: true }, orderBy: { position: 'asc' } } },
    });
  }

  async findAll({ ownerId, page = 1, limit = 20 } = {}) {
    const where = ownerId ? { ownerId } : {};
    const [items, total] = await Promise.all([
      this.db.board.findMany({ where, skip: (page - 1) * limit, take: limit }),
      this.db.board.count({ where }),
    ]);
    return { items, total, page, limit };
  }

  async create(data) {
    return this.db.board.create({ data });
  }

  async update(id, data) {
    return this.db.board.update({ where: { id }, data });
  }

  async delete(id) {
    return this.db.board.delete({ where: { id } });
  }
}

module.exports = { BoardRepository };
