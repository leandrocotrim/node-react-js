/**
 * PATTERN: DataLoader — solves N+1 query problem.
 * When resolving Task.assignee for 20 tasks, DataLoader batches all 20 user IDs
 * into ONE SELECT ... WHERE id IN (...) instead of 20 separate queries.
 */
const DataLoader = require('dataloader');

const createUserLoader = (prisma) =>
  new DataLoader(async (userIds) => {
    const users = await prisma.user.findMany({
      where: { id: { in: [...userIds] } },
    });
    const userMap = new Map(users.map((u) => [u.id, u]));
    // DataLoader requires result array to match input order exactly
    return userIds.map((id) => userMap.get(id) ?? null);
  });

module.exports = { createUserLoader };
