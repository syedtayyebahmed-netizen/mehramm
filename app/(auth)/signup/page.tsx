import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { signUp } from "../actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { GoogleIcon } from "@/components/google-icon";
import { PasswordField } from "@/components/password-field";
import { t } from "@/lib/i18n";

export default async function SignUp({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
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

      <form action={signUp} className="flex flex-1 flex-col px-[22px] pb-8 pt-6">
        <p className="text-xs font-semibold text-rose-strong">{t("Let's get started")}</p>
        <div className="mt-2.5">
          <Headline emphasis={t("account.")}>{t("Create your")}</Headline>
        </div>
        <p className="mt-2.5 text-sm leading-normal text-subtle">
          {t("Start with your account details. You will complete your profile next.")}
        </p>

        {error && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("auth.error.generic")}</Note>
          </div>
        )}

        <div className="mt-2.5">
          <Field label={t("auth.email")} htmlFor="email" icon={<Mail className="size-4" aria-hidden="true" />}>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder={t("you@example.com")} />
          </Field>
          <PasswordField name="password" withStrength />
        </div>

        <div className="mt-auto pt-6">
          <Button type="submit" variant="ink">{t("auth.signup.cta")}</Button>
          <div className="my-3.5 flex items-center gap-3 text-xs text-subtle before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">{t("or")}</div>
          {/* Google: not wired in Phase 1 */}
          <Button variant="white" type="button" disabled aria-disabled="true">
            <GoogleIcon />
            {t("Continue with Google")}
          </Button>
          <p className="mt-3.5 text-center text-[11.5px] leading-normal text-subtle">
            {t("Already have an account?")}{" "}
            <Link href="/login" className="font-medium text-rose-strong">{t("Log In")}</Link>
            <br />
            {t("By creating an account, you agree to our")}{" "}
            <a className="font-medium text-body">{t("Terms of Use")}</a>
            {" "}{t("and")}{" "}
            <a className="font-medium text-body">{t("Privacy Policy")}</a>
          </p>
        </div>
      </form>
    </main>
  );
}
