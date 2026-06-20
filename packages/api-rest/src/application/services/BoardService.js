/**
 * PATTERN: Facade (Structural)
 * BoardService exposes a simple interface over:
 *   - BoardRepository (data access)
 *   - UserRepository (member validation)
 *   - NotificationFactory (notifications on board changes)
 *   - domainEvents (Observer)
 * Callers don't need to know about any of those subsystems.
 */
const { v4: uuidv4 } = require('uuid');
const { NotificationFactory } = require('../../domain/notifications/NotificationFactory');
const { domainEvents, EVENTS } = require('../../infrastructure/events/eventEmitter');

class BoardService {
  constructor(boardRepository, userRepository) {
    this.boardRepository = boardRepository;
    this.userRepository = userRepository;
  }

  async getBoardById(id) {
    const board = await this.boardRepository.findById(id);
    if (!board) {
      const err = new Error(`Board ${id} not found`);
      err.code = 'NOT_FOUND';
      throw err;
    }
    return board;
  }

  async listBoards(filters = {}) {
    return this.boardRepository.findAll(filters);
  }

  async createBoard({ title, ownerId }) {
    const owner = await this.userRepository.findById(ownerId);
    if (!owner) {
      const err = new Error(`User ${ownerId} not found`);
      err.code = 'NOT_FOUND';
      throw err;
    }
    const board = await this.boardRepository.create({ id: uuidv4(), title, ownerId });
    domainEvents.emit(EVENTS.BOARD_UPDATED, board);
    return board;
  }

  async updateBoard(id, data, requestingUserId) {
    const board = await this.getBoardById(id);
    if (board.ownerId !== requestingUserId) {
      const err = new Error('Forbidden');
      err.code = 'FORBIDDEN';
      throw err;
    }
    const updated = await this.boardRepository.update(id, data);
    domainEvents.emit(EVENTS.BOARD_UPDATED, updated);

    // Notify owner of change (Factory creates the right notification type)
    const notification = NotificationFactory.create('in-app', {
      userId: requestingUserId,
      message: `Board "${updated.title}" was updated`,
    });
    await notification.send();

    return updated;
  }

  async deleteBoard(id, requestingUserId) {
    const board = await this.getBoardById(id);
    if (board.ownerId !== requestingUserId) {
      const err = new Error('Forbidden');
      err.code = 'FORBIDDEN';
      throw err;
    }
    return this.boardRepository.delete(id);
  }
}

module.exports = { BoardService };
