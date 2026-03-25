const nextJest = require("next/jest");

/**
 * next/jest automatically:
 *  - loads .env.test.local / .env.local
 *  - applies SWC transforms (no Babel needed)
 *  - mocks CSS Modules, static file imports, and next/navigation
 */
const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  // Use a browser-like environment so React & DOM APIs work in tests
  testEnvironment: "jsdom",

  // Load jest-dom matchers (toBeInTheDocument, toHaveTextContent…)
  // after the test environment is set up, but before tests run
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
};

module.exports = createJestConfig(config);
