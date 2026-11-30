import { defineConfig } from "vitest/config";
import path from "node:path";
import { loadEnv } from "vite";

const env = loadEnv("test", process.cwd(), "");
export default defineConfig({
  esbuild: { jsx: "automatic" },
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  test: {
    env: env,
    environment: "node",
    globalSetup: "./tests/global-setup.ts",
    pool: "forks",
    maxWorkers: 1,
    minWorkers: 1,
    include: ["tests/unit/**/*.test.ts", "tests/rls/**/*.test.ts"],
  },
});

