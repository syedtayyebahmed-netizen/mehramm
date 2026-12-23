import Link from "next/link";
import { ArrowLeft, ChevronRight, Mail } from "lucide-react";
import { signIn } from "../actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { PasswordField } from "@/components/password-field";
import { GoogleIcon } from "@/components/google-icon";
import { t } from "@/lib/i18n";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper">
      <div className="px-[22px] pt-4">
        <Link
          href="/welcome"
          aria-label={t("Back")}
          className="grid size-[42px] place-items-center rounded-full bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)]"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Link>
      </div>

      <form action={signIn} className="flex flex-1 flex-col px-[22px] pb-8 pt-6">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-strong">
          <span aria-hidden="true" className="font-serif text-[22px] italic leading-none">m</span>
          Mehramm
        </p>
        <div className="mt-2.5">
          <Headline emphasis={t("back.")}>{t("Welcome")}</Headline>
        </div>
        <p className="mt-2.5 text-sm leading-normal text-subtle">{t("Log in to continue to Mehramm.")}</p>

        {error && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("auth.error.generic")}</Note>
          </div>
        )}

        <div className="mt-3">
          <Field label={t("auth.email")} htmlFor="email" icon={<Mail className="size-4" aria-hidden="true" />}>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder={t("you@example.com")} />
          </Field>
          <PasswordField name="password" />
        </div>

        {/* Forgot password: no /forgot-password route in Phase 1 */}
        <div className="mt-2.5 text-right">
          <span aria-disabled="true" className="inline-flex min-h-11 items-center text-[12.5px] font-medium text-rose-strong">
            {t("Forgot password?")}
          </span>
        </div>

        <div className="mt-auto pt-6">
          <Button type="submit" variant="ink">
            {t("auth.login.cta")}
            <ChevronRight className="size-4" aria-hidden="true" />
          </Button>
          <div className="my-3.5 flex items-center gap-3 text-xs text-subtle before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">{t("or")}</div>
          {/* Google: not wired in Phase 1 */}
          <Button variant="white" type="button" disabled aria-disabled="true">
            <GoogleIcon />
            {t("Continue with Google")}
          </Button>
          <p className="mt-4 text-center text-[13px] text-subtle">
            {t("Don't have an account?")}{" "}
            <Link href="/signup" className="font-medium text-rose-strong">{t("Create Account")}</Link>
          </p>
          <p className="mt-3 text-center text-[11.5px] leading-normal text-subtle">
            <a className="underline">{t("Terms of Use")}</a>
            {"  ·  "}
            <a className="underline">{t("Privacy Policy")}</a>
          </p>
        </div>
      </form>
    </main>
  );
}

