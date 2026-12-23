"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Flag, X } from "lucide-react";
import { decideVerification } from "../actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { t } from "@/lib/i18n";

type Fact = { label: string; value: string | null };

function CnicImage({ src, label }: { src: string; label: string }) {
  return (
    <div className="relative h-[150px] overflow-hidden rounded-2xl bg-sand">
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center text-[13px] text-subtle">{t("No document uploaded")}</div>
      )}
      <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1 text-xs font-medium text-white">{label}</span>
    </div>
  );
}

export function ReviewPanel({
  profileId,
  frontUrl,
  backUrl,
  facts,
  familyIntro,
  next,
}: {
  profileId: string;
  frontUrl: string;
  backUrl: string;
  facts: Fact[];
  familyIntro: string | null;
  next: { name: string; href: string } | null;
}) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function decide(d: "approved" | "rejected" | "flagged") {
    setBusy(true);
    setFailed(false);
    try {
      await decideVerification(profileId, d, note);
      setNote("");
      // Stay busy after success: the keyed remount of the next applicant resets it.
      router.refresh();
    } catch {
      setFailed(true);
      setBusy(false);
    }
  }
  return (
    <>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <CnicImage src={frontUrl} label={t("CNIC — Front")} />
        <CnicImage src={backUrl} label={t("CNIC — Back")} />
      </div>
      <dl className="mt-3.5 grid grid-cols-4 gap-2">
        {facts
          .filter((f) => f.value)
          .map((f) => (
            <div key={f.label} className="min-w-0 rounded-[14px] bg-surface px-3 py-2.5 shadow-[inset_0_0_0_1px_var(--color-line)]">
              <dt className="text-[11px] text-subtle">{f.label}</dt>
              <dd className="mt-0.5 truncate text-[13.5px] font-semibold">{f.value}</dd>
            </div>
          ))}
      </dl>
      {familyIntro ? (
        <div className="mt-2 rounded-[14px] bg-surface px-3 py-2.5 shadow-[inset_0_0_0_1px_var(--color-line)]">
          <div className="text-[11px] text-subtle">{t("Family intro")}</div>
          <p className="mt-0.5 text-[13px]">{familyIntro}</p>
        </div>
      ) : null}
      <Field label={t("admin.note")} htmlFor="reviewer-note">
        <textarea
          id="reviewer-note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t("Internal note, not shown to the member")}
        />
      </Field>
      {failed ? (
        <p role="alert" className="mt-2 text-[12.5px] text-error">{t("Could not save the decision. Try again.")}</p>
      ) : null}
      <div className="mt-auto flex items-center gap-2.5 pt-4">
        <Button size="sm" disabled={busy} onClick={() => decide("approved")} className="bg-success-strong px-7 hover:bg-success-strong/90">
          <Check size={16} aria-hidden="true" />
          {t("admin.approve")}
        </Button>
        <Button size="sm" variant="white" disabled={busy} onClick={() => decide("rejected")} className="px-6 text-error">
          <X size={16} aria-hidden="true" />
          {t("admin.reject")}
        </Button>
        <Button size="sm" variant="white" disabled={busy} onClick={() => decide("flagged")} className="px-[22px]">
          <Flag size={16} aria-hidden="true" />
          {t("admin.flag")}
        </Button>
        {next ? (
          <Link href={next.href} className="ml-auto truncate text-xs text-subtle underline-offset-2 hover:underline">
            {`${t("Next:")} ${next.name} →`}
          </Link>
        ) : null}
      </div>
    </>
  );
}
