import { createServerClient as createSSRClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getEnv } from "@/lib/env";

export async function createServerClient() {
  const cookieStore = await cookies();
  const { url, anonKey } = getEnv();
  return createSSRClient(url, anonKey, {
    cookies: {
      getAll() { return cookieStore.getAll(); },
      setAll(toSet) {
        try { toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); } catch { /* called from a Server Component: ignore */ }
      },
    },
  });
}
