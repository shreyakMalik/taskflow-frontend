export default {
  testEnvironment: 'jsdom',

  setupFilesAfterEnv: [
    '<rootDir>/src/tests/setupTests.cjs'
  ],

  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },

  moduleFileExtensions: ['js', 'jsx'],
}