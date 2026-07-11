"use client";
import { useState } from "react";
import { submitCnic } from "../../actions";
import { t } from "@/lib/i18n";

const field = "mt-1 w-full border rounded-lg px-3 py-2.5 bg-white text-sm";

export function UploadForm() {
  const [front, setFront] = useState(false);
  const [back, setBack] = useState(false);
  const [consent, setConsent] = useState(false);
  return (
    <form action={submitCnic} className="flex flex-col gap-3">
      <label className="text-sm font-medium">{t("cnic.number")}<input name="cnic_number" inputMode="numeric" placeholder="35202-1234567-1" required className={field} /></label>
      <label className="text-sm font-medium">{t("cnic.front")}
        <input name="front" type="file" accept="image/*" capture="environment" required onChange={(e) => setFront(!!e.target.files?.length)} className={field} />
      </label>
      <label className="text-sm font-medium">{t("cnic.back")}
        <input name="back" type="file" accept="image/*" capture="environment" required onChange={(e) => setBack(!!e.target.files?.length)} className={field} />
      </label>
      <label className="flex gap-2 items-start text-xs text-muted">
        <input name="consent" type="checkbox" onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
        <span>{t("cnic.consent")}</span>
      </label>
      <button disabled={!front || !back || !consent} className="mt-1 py-3.5 rounded-[10px] bg-teal text-ivory font-semibold disabled:opacity-40">{t("cnic.submit")}</button>
    </form>
  );
}
