/** @type {import('jest').Config} */
module.exports = {
  projects: [
    '<rootDir>/packages/shared',
    '<rootDir>/packages/api-rest',
    '<rootDir>/packages/api-graphql',
    '<rootDir>/packages/frontend',
  ],
  coverageDirectory: '<rootDir>/coverage',
  coverageThreshold: {
    global: {
      lines: 70,
      functions: 70,
      branches: 60,
    },
  },
};
