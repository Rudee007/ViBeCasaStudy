import { createDefaultPreset } from "ts-jest";

export default {
  testEnvironment: "jsdom",

  roots: ["<rootDir>/src"],

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      { tsconfig: "tsconfig.app.json" }
    ]
  },

  setupFilesAfterEnv: ["<rootDir>/src/setupTests.ts"],

  testMatch: ["**/__tests__/**/*.test.(ts|tsx)"],

  moduleNameMapper: {
    "\\.(css|scss)$": "identity-obj-proxy"
  }
};
