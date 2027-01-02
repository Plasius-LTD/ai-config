import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
    passWithNoTests: false,
    coverage: {
      include: ["src/**", "scripts/verify-public-package.cjs"],
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      reportsDirectory: "./coverage",
      exclude: [
        "tests/**",
        "dist/**",
        "coverage/**",
        "scripts/**/!(verify-public-package).cjs",
        "**/*.config.{js,ts}",
        "**/.eslintrc.{js,cjs}",
        "eslint.config.js",
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        statements: 75,
        branches: 60,
      },
    },
  },
});
