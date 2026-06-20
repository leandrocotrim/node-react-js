/** @type {import('jest').Config} */
module.exports = {
  displayName: 'api-rest',
  testEnvironment: 'node',
  testMatch: ['<rootDir>/__tests__/**/*.test.js'],
  transform: {
    '^.+\\.js$': ['babel-jest', { rootMode: 'upward' }],
  },
  moduleNameMapper: {
    '^@taskboard/shared$': '<rootDir>/../shared/src/index.js',
  },
  coveragePathIgnorePatterns: ['/node_modules/', '/prisma/'],
};
