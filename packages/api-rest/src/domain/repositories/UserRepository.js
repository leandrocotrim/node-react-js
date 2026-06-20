const { IRepository } = require('./IRepository');
const { getPrismaClient } = require('../../infrastructure/database/prisma');

class UserRepository extends IRepository {
  constructor() {
    super();
    this.db = getPrismaClient();
  }

  async findById(id) {
    return this.db.user.findUnique({ where: { id } });
  }

  async findByEmail(email) {
    return this.db.user.findUnique({ where: { email } });
  }

  async findAll({ page = 1, limit = 20 } = {}) {
    const [items, total] = await Promise.all([
      this.db.user.findMany({ skip: (page - 1) * limit, take: limit }),
      this.db.user.count(),
    ]);
    return { items, total, page, limit };
  }

  async create(data) {
    return this.db.user.create({ data });
  }

  async update(id, data) {
    return this.db.user.update({ where: { id }, data });
  }

  async delete(id) {
    return this.db.user.delete({ where: { id } });
  }
}

module.exports = { UserRepository };
