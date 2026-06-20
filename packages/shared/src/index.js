module.exports = {
  ...require('./types/domain'),
  schemas: {
    ...require('./schemas/task.schema'),
    ...require('./schemas/user.schema'),
    ...require('./schemas/board.schema'),
  },
  utils: {
    ...require('./utils/fp'),
    ...require('./utils/validation'),
  },
};
