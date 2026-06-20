const { BoardService } = require('../../src/application/services/BoardService');

jest.mock('../../src/infrastructure/events/eventEmitter', () => ({
  domainEvents: { emit: jest.fn() },
  EVENTS: { BOARD_UPDATED: 'board:updated' },
}));

const makeBoardRepo = (overrides = {}) => ({
  findById: jest.fn(),
  findAll: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  ...overrides,
});

const makeUserRepo = (overrides = {}) => ({
  findById: jest.fn(),
  findByEmail: jest.fn(),
  ...overrides,
});

describe('BoardService.createBoard', () => {
  it('throws NOT_FOUND when owner user does not exist', async () => {
    const boardRepo = makeBoardRepo();
    const userRepo = makeUserRepo({ findById: jest.fn().mockResolvedValue(null) });
    const service = new BoardService(boardRepo, userRepo);
    await expect(service.createBoard({ title: 'Sprint 1', ownerId: 'ghost' })).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('creates board when owner exists', async () => {
    const owner = { id: 'u1', name: 'Alice' };
    const board = { id: 'b1', title: 'Sprint 1', ownerId: 'u1' };
    const boardRepo = makeBoardRepo({ create: jest.fn().mockResolvedValue(board) });
    const userRepo = makeUserRepo({ findById: jest.fn().mockResolvedValue(owner) });
    const service = new BoardService(boardRepo, userRepo);
    const result = await service.createBoard({ title: 'Sprint 1', ownerId: 'u1' });
    expect(result).toEqual(board);
  });
});

describe('BoardService.updateBoard', () => {
  it('throws FORBIDDEN when requester is not the owner', async () => {
    const board = { id: 'b1', title: 'Old', ownerId: 'alice' };
    const boardRepo = makeBoardRepo({ findById: jest.fn().mockResolvedValue(board) });
    const service = new BoardService(boardRepo, makeUserRepo());
    await expect(service.updateBoard('b1', { title: 'New' }, 'bob')).rejects.toMatchObject({ code: 'FORBIDDEN' });
  });
});
