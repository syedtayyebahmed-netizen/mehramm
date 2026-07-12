import { defineConfig, configDefaults } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Default (unit) run: jsdom, and exclude integration tests — those need a live
// Supabase project and their own config that loads .env.local (see
// vitest.integration.config.ts). Loading .env.local here would populate the env
// vars that tests/unit/env.test.ts expects to be absent.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    exclude: [...configDefaults.exclude, "tests/integration/**"],
  },
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
});
