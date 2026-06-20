/**
 * SRP: TaskService handles task business logic only.
 * DIP: injected with TaskRepository (interface), a sort strategy, and event emitter.
 */
const { v4: uuidv4 } = require('uuid');
const { tasksCreatedTotal } = require('../../infrastructure/monitoring/metrics');
const { domainEvents, EVENTS } = require('../../infrastructure/events/eventEmitter');
const { TaskQueryBuilder } = require('../builders/TaskQueryBuilder');

class TaskService {
  constructor(taskRepository, sortStrategy = null) {
    this.taskRepository = taskRepository;
    this.sortStrategy = sortStrategy;
  }

  async getById(id) {
    const task = await this.taskRepository.findById(id);
    if (!task) {
      const err = new Error(`Task ${id} not found`);
      err.code = 'NOT_FOUND';
      throw err;
    }
    return task;
  }

  async query(filters = {}) {
    const query = new TaskQueryBuilder()
      .byColumn(filters.columnId)
      .byAssignee(filters.assigneeId)
      .byPriority(filters.priority)
      .paginate(filters.page ?? 1, filters.limit ?? 20)
      .sortBy(filters.sortBy ?? 'createdAt', filters.sortOrder ?? 'desc');

    if (filters.overdue) query.overdueOnly();
    if (filters.tags?.length) query.withTags(filters.tags);

    const result = await this.taskRepository.findAll(query.build());

    // Apply in-memory sort strategy if provided (Strategy pattern)
    if (this.sortStrategy) {
      result.items = this.sortStrategy.sort(result.items);
    }

    return result;
  }

  async create(data) {
    const task = await this.taskRepository.create({ id: uuidv4(), ...data });
    tasksCreatedTotal.inc(); // Prometheus metric
    domainEvents.emit(EVENTS.TASK_CREATED, task); // Observer
    return task;
  }

  async update(id, data) {
    await this.getById(id); // ensure exists
    const updated = await this.taskRepository.update(id, data);

    if (data.assigneeId) {
      domainEvents.emit(EVENTS.TASK_ASSIGNED, { task: updated, assigneeId: data.assigneeId });
    }
    return updated;
  }

  async delete(id) {
    await this.getById(id);
    return this.taskRepository.delete(id);
  }
}

module.exports = { TaskService };
