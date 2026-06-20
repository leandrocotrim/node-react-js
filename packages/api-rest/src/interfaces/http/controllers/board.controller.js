const { BoardService } = require('../../../application/services/BoardService');
const { BoardRepository } = require('../../../domain/repositories/BoardRepository');
const { UserRepository } = require('../../../domain/repositories/UserRepository');

const boardService = new BoardService(new BoardRepository(), new UserRepository());

const list = async (req, res, next) => {
  try {
    const result = await boardService.listBoards({ ownerId: req.user.sub });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const board = await boardService.getBoardById(req.params.id);
    res.status(200).json(board);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const board = await boardService.createBoard({ ...req.body, ownerId: req.user.sub });
    res.status(201).json(board);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const board = await boardService.updateBoard(req.params.id, req.body, req.user.sub);
    res.status(200).json(board);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await boardService.deleteBoard(req.params.id, req.user.sub);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { list, getById, create, update, remove };
