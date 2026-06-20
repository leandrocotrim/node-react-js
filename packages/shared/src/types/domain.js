/**
 * Domain entity classes — OO paradigm with encapsulation.
 * Each entity owns its invariants. LSP: all extend BaseEntity.
 */

class BaseEntity {
  constructor({ id, createdAt, updatedAt }) {
    this.id = id;
    this.createdAt = createdAt ?? new Date().toISOString();
    this.updatedAt = updatedAt ?? new Date().toISOString();
  }

  touch() {
    this.updatedAt = new Date().toISOString();
    return this;
  }

  toJSON() {
    return { ...this };
  }
}

class User extends BaseEntity {
  constructor({ id, name, email, role = 'member', createdAt, updatedAt }) {
    super({ id, createdAt, updatedAt });
    this.name = name;
    this.email = email;
    this.role = role;
  }

  isAdmin() {
    return this.role === 'admin';
  }
}

class Board extends BaseEntity {
  constructor({ id, title, ownerId, columns = [], createdAt, updatedAt }) {
    super({ id, createdAt, updatedAt });
    this.title = title;
    this.ownerId = ownerId;
    this.columns = columns;
  }

  addColumn(column) {
    this.columns = [...this.columns, column];
    this.touch();
    return this;
  }
}

class Column extends BaseEntity {
  constructor({ id, title, boardId, position = 0, tasks = [], createdAt, updatedAt }) {
    super({ id, createdAt, updatedAt });
    this.title = title;
    this.boardId = boardId;
    this.position = position;
    this.tasks = tasks;
  }
}

// PRIORITY enum — OCP: extend without modifying switch statements
const Priority = Object.freeze({
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
});

class Task extends BaseEntity {
  constructor({ id, title, description, columnId, assigneeId, priority = Priority.MEDIUM, dueDate, tags = [], createdAt, updatedAt }) {
    super({ id, createdAt, updatedAt });
    this.title = title;
    this.description = description;
    this.columnId = columnId;
    this.assigneeId = assigneeId;
    this.priority = priority;
    this.dueDate = dueDate ?? null;
    this.tags = tags;
  }

  isOverdue() {
    if (!this.dueDate) return false;
    return new Date(this.dueDate) < new Date();
  }

  assign(userId) {
    this.assigneeId = userId;
    this.touch();
    return this;
  }
}

module.exports = { BaseEntity, User, Board, Column, Task, Priority };
