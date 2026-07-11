import { signIn } from "../actions";
import { t } from "@/lib/i18n";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="min-h-dvh bg-ivory flex flex-col justify-center px-6 max-w-md mx-auto">
      <h1 className="text-xl font-semibold mb-6">{t("auth.login.title")}</h1>
      {error && <p className="text-error text-sm mb-4">{t("auth.error.generic")}</p>}
      <form action={signIn} className="flex flex-col gap-4">
        <label className="text-sm font-medium">{t("auth.email")}
          <input name="email" type="email" required className="mt-1 w-full border rounded-lg px-3 py-2.5 bg-white" />
        </label>
        <label className="text-sm font-medium">{t("auth.password")}
          <input name="password" type="password" required minLength={8} className="mt-1 w-full border rounded-lg px-3 py-2.5 bg-white" />
        </label>
        <button className="mt-2 py-3.5 rounded-[10px] bg-teal text-ivory font-semibold">{t("auth.login.cta")}</button>
      </form>
    </main>
  );
}
