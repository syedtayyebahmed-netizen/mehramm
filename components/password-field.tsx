"use client";
import { useState } from "react";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { Field } from "@/components/ui/field";
import { passwordStrength } from "@/lib/password-strength";
import { t } from "@/lib/i18n";

export function PasswordField({
  name,
  withStrength = false,
}: {
  name: "password";
  withStrength?: boolean;
}) {
  const [value, setValue] = useState("");
  const [shown, setShown] = useState(false);
  const { score, remaining } = passwordStrength(value);
  const good = score >= 3;

  return (
    <>
      <Field
        label={t("auth.password")}
        htmlFor={name}
        icon={<KeyRound className="size-4" aria-hidden="true" />}
        trailing={
          <button
            type="button"
            onClick={() => setShown((s) => !s)}
            aria-label={shown ? t("Hide password") : t("Show password")}
            aria-pressed={shown}
            className="-mr-2 flex size-11 items-center justify-center rounded-full text-subtle outline-none focus-visible:ring-4 focus-visible:ring-ink/20"
          >
            {shown ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
          </button>
        }
      >
        <input
          id={name}
          name={name}
          type={shown ? "text" : "password"}
          required
          minLength={8}
          autoComplete={withStrength ? "new-password" : "current-password"}
          placeholder="••••••••"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-describedby={withStrength ? "password-hint" : undefined}
        />
      </Field>
      {withStrength ? (
        <div className="mx-1 mt-2.5">
          <div className="flex gap-1" aria-hidden="true">
            {[1, 2, 3, 4].map((bar) => (
              <i
                key={bar}
                className={`block h-1 flex-1 rounded-full transition-colors ${
                  bar <= score ? (good ? "bg-success" : "bg-warning") : "bg-track"
                }`}
              />
            ))}
          </div>
          <p id="password-hint" className="mt-1.5 flex justify-between text-[11.5px] text-subtle" aria-live="polite">
            <span>{t("At least 8 characters")}</span>
            {value.length > 0 && remaining > 0 ? (
              <span className="font-medium text-warning-strong">{`${remaining} ${t("more to go")}`}</span>
            ) : null}
          </p>
        </div>
      ) : null}
    </>
  );
}
