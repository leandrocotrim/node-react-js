/**
 * PATTERN: Observer (via Node.js EventEmitter)
 * Domain events are emitted here; listeners react without tight coupling.
 * BoardService emits → NotificationFactory reacts → SRP maintained.
 */
const { EventEmitter } = require('events');

const EVENTS = Object.freeze({
  TASK_CREATED: 'task:created',
  TASK_ASSIGNED: 'task:assigned',
  TASK_COMPLETED: 'task:completed',
  BOARD_UPDATED: 'board:updated',
});

// Single emitter for the process — subscribers import this instance
const domainEvents = new EventEmitter();
domainEvents.setMaxListeners(20);

module.exports = { domainEvents, EVENTS };
