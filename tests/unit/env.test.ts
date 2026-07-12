import { describe, it, expect, afterEach } from "vitest";
import { getEnv } from "@/lib/env";

const KEYS = ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY", "CNIC_HASH_SECRET"];

afterEach(() => { for (const k of KEYS) delete process.env[k]; });

describe("getEnv", () => {
  it("throws when a required var is missing", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://x.supabase.co";
    expect(() => getEnv()).toThrow(/SUPABASE_SERVICE_ROLE_KEY/);
  });
  it("returns all values when present", () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://x.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "anon";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service";
    process.env.CNIC_HASH_SECRET = "pepper";
    expect(getEnv().anonKey).toBe("anon");
  });
});
