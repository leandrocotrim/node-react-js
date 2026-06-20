/**
 * PATTERN: Repository + SOLID LSP
 * IRepository defines the contract all repositories must honour.
 * Services depend on this interface (DIP), not on Prisma directly.
 */
class IRepository {
  async findById(_id) { throw new Error('Not implemented'); }
  async findAll(_filters) { throw new Error('Not implemented'); }
  async create(_data) { throw new Error('Not implemented'); }
  async update(_id, _data) { throw new Error('Not implemented'); }
  async delete(_id) { throw new Error('Not implemented'); }
}

module.exports = { IRepository };
