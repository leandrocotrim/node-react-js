/** @type {import('jest').Config} */
module.exports = {
  displayName: 'frontend',
  testEnvironment: 'jsdom',
  testMatch: [
    '<rootDir>/src/**/*.test.{js,jsx}',
    '<rootDir>/__tests__/**/*.test.{js,jsx}',
  ],
  transform: {
    '^.+\\.(js|jsx)$': ['babel-jest', { rootMode: 'upward' }],
    '^.+\\.css$': '<rootDir>/__tests__/cssTransform.js',
  },
  moduleNameMapper: {
    '^@taskboard/shared$': '<rootDir>/../shared/src/index.js',
    '^.+\\.module\\.css$': '<rootDir>/__tests__/cssModulesMock.js',
  },
  setupFilesAfterFramework: ['@testing-library/jest-dom'],
};
