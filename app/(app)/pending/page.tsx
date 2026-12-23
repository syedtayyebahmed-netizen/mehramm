import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Clock, ShieldCheck, X } from "lucide-react";
import { createServerClient } from "@/lib/supabase/server";
import { buttonVariants } from "@/components/ui/button";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { t } from "@/lib/i18n";

type StepState = "done" | "current" | "upcoming" | "error";

function StepDot({ state }: { state: StepState }) {
  if (state === "done") {
    return (
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-success text-white">
        <Check className="size-3" aria-hidden="true" />
      </span>
    );
  }
  if (state === "error") {
    return (
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-error text-white">
        <X className="size-3" aria-hidden="true" />
      </span>
    );
  }
  if (state === "current") {
    return (
      <span className="animate-pulse-ring grid size-6 shrink-0 place-items-center rounded-full bg-rose">
        <i className="size-2 rounded-full bg-white" />
      </span>
    );
  }
  return <span className="size-6 shrink-0 rounded-full shadow-[inset_0_0_0_1.5px_#D3C9C0]" />;
}

export default async function Pending() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", user.id).single();
  const rejected = profile?.status === "rejected";

  const steps: { label: string; state: StepState }[] = [
    { label: t("pending.basic"), state: "done" },
    { label: t("pending.cnic"), state: rejected ? "error" : "done" },
    { label: t("pending.review"), state: rejected ? "upcoming" : "current" },
    { label: t("Profile approved"), state: "upcoming" },
  ];

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper px-[22px] pb-8 pt-10">
      <div className="text-center">
        <div className="relative mx-auto size-[132px]">
          <div className="animate-spin absolute inset-0 rounded-full border-2 border-dashed border-rose/35 [animation-duration:18s]" />
          <div className="aura aura-1 absolute inset-3.5 grid place-items-center rounded-full shadow-[0_18px_40px_#E0446D40]">
            <ShieldCheck className="relative z-10 size-[42px] text-white" strokeWidth={1.5} aria-hidden="true" />
          </div>
        </div>
        <div className="mt-6">
          <Headline>{rejected ? t("We couldn't verify your profile") : t("pending.title")}</Headline>
        </div>
        <p className="mx-auto mt-2.5 max-w-[300px] text-[13.5px] leading-normal text-subtle">{rejected ? t("pending.rejected") : t("pending.body")}</p>
      </div>

      {rejected && (
        <div className="mt-5 flex flex-col gap-3" role="alert">
          <Link href="/onboarding/cnic" className={buttonVariants({ variant: "rose" })}>
            {t("pending.reupload")}
          </Link>
        </div>
      )}

      <section className="mt-5 rounded-3xl bg-surface px-4 pb-1.5 pt-4" aria-labelledby="submission-status">
        <h2 id="submission-status" className="mb-3 text-xs font-semibold uppercase tracking-[0.3px] text-subtle">
          {t("Submission status")}
        </h2>
        <ol>
          {steps.map((step, i) => (
            <li key={i} className="relative flex items-center gap-3 pb-3.5">
              <StepDot state={step.state} />
              <span
                className={`flex-1 text-[13.5px] ${
                  step.state === "current"
                    ? "font-semibold text-ink"
                    : step.state === "error"
                      ? "font-semibold text-error"
                      : step.state === "upcoming"
                        ? "text-subtle"
                        : "font-medium text-success-strong"
                }`}
              >
                {step.label}
              </span>
              {i < steps.length - 1 && (
                <i
                  aria-hidden="true"
                  className={`absolute bottom-0.5 left-[11px] top-[26px] w-0.5 ${step.state === "done" ? "bg-success" : "bg-track"}`}
                />
              )}
            </li>
          ))}
        </ol>
      </section>

      {!rejected && (
        <div className="mt-auto pt-6">
          <Note tone="sand" icon={<Clock className="mt-0.5 size-4 text-subtle" aria-hidden="true" />}>
            {t("Expected review time: 1–2 working days. You will receive a notification.")}
          </Note>
        </div>
      )}
    </main>
  );
}
