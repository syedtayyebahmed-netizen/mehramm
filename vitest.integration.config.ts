// Integration test config: loads .env.local and runs only tests/integration,
// which exercise the linked hosted Supabase project as different roles.
// Kept separate from the unit config so unit runs stay hermetic (no .env.local).
import { config as loadEnv } from "dotenv";
loadEnv({ path: ".env.local" });
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    globals: true,
    fileParallelism: false,
    include: ["tests/integration/**/*.test.ts"],
  },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
