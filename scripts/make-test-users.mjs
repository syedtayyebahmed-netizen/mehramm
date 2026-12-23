// Creates a draft test user and a reviewer test user in the live dev Supabase project.
// Usage: node scripts/make-test-users.mjs
// Writes credentials to .env.test-users.local (git-ignored). Never prints secrets.
import { createClient } from "@supabase/supabase-js";
import { readFileSync, writeFileSync } from "node:fs";
import { randomBytes, randomInt } from "node:crypto";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

function loadEnv(file) {
  const env = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
  return env;
}

const env = loadEnv(resolve(root, ".env.local"));
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !anonKey || !serviceKey) throw new Error("Missing Supabase env vars in .env.local");

const opts = { auth: { persistSession: false } };
const admin = createClient(url, serviceKey, opts);

function randomPassword() {
  const sets = ["abcdefghijkmnopqrstuvwxyz", "ABCDEFGHJKLMNPQRSTUVWXYZ", "23456789", "!@#$%^&*"];
  const chars = sets.map((s) => s[randomInt(s.length)]);
  const all = sets.join("");
  while (chars.length < 20) chars.push(all[randomInt(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

async function createUser(prefix) {
  const email = `${prefix}.${randomBytes(3).toString("hex")}@mehramm.test`;
  const password = randomPassword();
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  return { id: data.user.id, email, password };
}

const draft = await createUser("draft");
const reviewer = await createUser("reviewer");

// handle_new_user already adds 'member'; (user_id, role) is the PK, so add 'reviewer' alongside.
const { error: roleErr } = await admin
  .from("user_roles")
  .upsert({ user_id: reviewer.id, role: "reviewer" }, { onConflict: "user_id,role" });
if (roleErr) throw roleErr;

// Post-create checks (no secrets printed).
for (const [label, u] of [["draft", draft], ["reviewer", reviewer]]) {
  const c = createClient(url, anonKey, opts);
  const { error } = await c.auth.signInWithPassword({ email: u.email, password: u.password });
  if (error) throw new Error(`${label} sign-in failed: ${error.message}`);
  console.log(`${label}: sign-in ok`);
}
const { data: roles, error: rErr } = await admin.from("user_roles").select("role").eq("user_id", reviewer.id);
if (rErr) throw rErr;
console.log(`reviewer roles: ${roles.map((r) => r.role).sort().join(", ")}`);
const { data: prof } = await admin.from("profiles").select("status").eq("id", draft.id).single();
console.log(`draft profile status: ${prof?.status}`);

const out = resolve(root, ".env.test-users.local");
writeFileSync(
  out,
  [
    `DRAFT_EMAIL=${draft.email}`,
    `DRAFT_PASSWORD=${draft.password}`,
    `REVIEWER_EMAIL=${reviewer.email}`,
    `REVIEWER_PASSWORD=${reviewer.password}`,
    "",
  ].join("\n"),
);
console.log(out);
