/**
 * PATTERN: Strategy (Behavioral) + SOLID OCP + LSP
 * ISortStrategy defines the contract; concrete strategies implement it.
 * TaskService accepts any ISortStrategy — closed to modification, open to extension.
 */
class ISortStrategy {
  /**
   * @param {Array} tasks
   * @returns {Array} sorted tasks (new array — no mutation)
   */
  sort(_tasks) {
    throw new Error('ISortStrategy.sort() must be implemented');
  }
}

module.exports = { ISortStrategy };
