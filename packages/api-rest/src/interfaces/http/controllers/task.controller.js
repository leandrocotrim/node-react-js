const { TaskService } = require('../../../application/services/TaskService');
const { TaskRepository } = require('../../../domain/repositories/TaskRepository');

const taskService = new TaskService(new TaskRepository());

const list = async (req, res, next) => {
  try {
    const result = await taskService.query(req.query);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

const getById = async (req, res, next) => {
  try {
    const task = await taskService.getById(req.params.id);
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

const create = async (req, res, next) => {
  try {
    const task = await taskService.create(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

const update = async (req, res, next) => {
  try {
    const task = await taskService.update(req.params.id, req.body);
    res.status(200).json(task);
  } catch (err) {
    next(err);
  }
};

const remove = async (req, res, next) => {
  try {
    await taskService.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = { list, getById, create, update, remove };
