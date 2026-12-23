"use client";
import { useState } from "react";
import { Camera, Check, Lock } from "lucide-react";
import { submitCnic } from "../../actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Note } from "@/components/ui/note";
import { t } from "@/lib/i18n";

function CnicUploadTile({
  name,
  label,
  uploaded,
  onChange,
}: {
  name: string;
  label: string;
  uploaded: boolean;
  onChange: (uploaded: boolean) => void;
}) {
  return (
    <div>
      <div
        className={`relative flex h-[104px] items-center justify-center overflow-hidden rounded-[18px] focus-within:ring-2 focus-within:ring-ink focus-within:ring-offset-2 ${
          uploaded
            ? "bg-gradient-to-br from-[#DCEFE7] to-[#B9DCCF]"
            : "border-[1.5px] border-dashed border-[#CFC4BA] bg-surface"
        }`}
      >
        {uploaded ? (
          <span className="absolute bottom-2 right-2 grid size-[26px] place-items-center rounded-full bg-success text-white">
            <Check className="size-3.5" aria-hidden="true" />
          </span>
        ) : (
          <span className="flex flex-col items-center gap-1.5 px-2.5 text-center text-[11px] leading-snug text-subtle">
            <span className="grid size-9 place-items-center rounded-xl bg-rose-tint text-rose-ink">
              <Camera className="size-4" aria-hidden="true" />
            </span>
            {t("Take Photo or Choose from Gallery")}
          </span>
        )}
        <input
          name={name}
          type="file"
          accept="image/*"
          capture="environment"
          required
          onChange={(e) => onChange(!!e.target.files?.length)}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          aria-label={label}
        />
      </div>
      <div className="mx-1 mt-[7px] flex justify-between text-xs font-medium text-body">
        <span>{label}</span>
        {uploaded ? (
          <span className="text-success-strong">{t("Uploaded")}</span>
        ) : (
          <span className="text-rose-strong">{t("Required")}</span>
        )}
      </div>
    </div>
  );
}

export function UploadForm() {
  const [front, setFront] = useState(false);
  const [back, setBack] = useState(false);
  const [consent, setConsent] = useState(false);
  const canSubmit = front && back && consent;

  return (
    <form action={submitCnic} className="flex flex-1 flex-col">
      <div className="mt-2">
        <Field label={t("cnic.number")} htmlFor="cnic_number">
          <input
            id="cnic_number"
            name="cnic_number"
            inputMode="numeric"
            placeholder="35202-1234567-1"
            required
            className="tracking-[0.5px]"
          />
        </Field>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <CnicUploadTile name="front" label={t("cnic.front")} uploaded={front} onChange={setFront} />
        <CnicUploadTile name="back" label={t("cnic.back")} uploaded={back} onChange={setBack} />
      </div>

      <label className="mt-3.5 flex cursor-pointer items-start gap-2.5 text-[11.5px] leading-[1.45] text-subtle">
        <input
          name="consent"
          type="checkbox"
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-px size-[18px] shrink-0 accent-ink"
        />
        <span>{t("cnic.consent")}</span>
      </label>

      <div className="mt-auto pt-6">
        <div className="mb-2.5">
          <Note tone="mint" icon={<Lock className="mt-px size-3.5" aria-hidden="true" />}>
            <p>{t("We use your CNIC only to check your identity. It is never shown to other members.")}</p>
            <p className="mt-1">{t("CNIC confirms identity. It does not confirm sect or family lineage.")}</p>
          </Note>
        </div>
        <Button type="submit" variant="ink" disabled={!canSubmit} className="disabled:opacity-35">
          {t("cnic.submit")}
        </Button>
        {!canSubmit && (
          <p className="mt-2 text-center text-xs text-subtle">
            {t("Upload both CNIC photos and check the box to continue.")}
          </p>
        )}
      </div>
    </form>
  );
}
