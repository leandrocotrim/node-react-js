module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
    jest: true,
  },
  extends: [
    'airbnb',
    'airbnb/hooks',
    'prettier',
  ],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  rules: {
    // Allow named exports without default
    'import/prefer-default-export': 'off',
    // Allow unused vars prefixed with _
    'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    // Enforce consistent return — services always return or always throw
    'consistent-return': 'error',
    // Require destructuring for readability
    'prefer-destructuring': ['warn', { object: true, array: false }],
    // Classes should use this or be static
    'class-methods-use-this': 'warn',
    // Allow console in server-side code (will be shadowed by pino)
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    // React version detection
    'react/react-in-jsx-scope': 'off',
    // Allow JSX in .jsx files only
    'react/jsx-filename-extension': ['error', { extensions: ['.jsx'] }],
    // Prop types validation
    'react/prop-types': 'warn',
  },
  overrides: [
    {
      // Relax server-side node files
      files: ['packages/api-rest/**/*.js', 'packages/api-graphql/**/*.js', 'packages/shared/**/*.js'],
      rules: {
        'no-console': 'off',
        'react/jsx-filename-extension': 'off',
        'react/prop-types': 'off',
      },
    },
    {
      // Test files
      files: ['**/__tests__/**/*.{js,jsx}', '**/*.test.{js,jsx}'],
      rules: {
        'no-unused-expressions': 'off',
        'import/no-extraneous-dependencies': 'off',
      },
    },
  ],
};
