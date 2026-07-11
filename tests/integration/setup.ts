import { createClient } from "@supabase/supabase-js";

export function admin() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
}
export function anon() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
}
// Creates a confirmed user and returns a client authenticated as them.
export async function makeUser(email: string) {
  const a = admin();
  const password = "Password123!";
  const { data, error } = await a.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  const c = anon();
  await c.auth.signInWithPassword({ email, password });
  return { id: data.user!.id, client: c };
}
export async function cleanup(emailLike: string) {
  const a = admin();
  const { data } = await a.auth.admin.listUsers();
  for (const u of data.users) if (u.email?.includes(emailLike)) await a.auth.admin.deleteUser(u.id);
}
