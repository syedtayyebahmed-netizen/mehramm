"use client";
import { useState } from "react";
import { submitCnic } from "../../actions";
import { t } from "@/lib/i18n";

const fieldBox = "bg-input rounded-lg px-4 w-full text-foreground text-base font-body";
const fieldBoxStyle = { height: "52px", border: "1.5px solid #E5DFD0" } as const;

function CnicUploadBox({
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
    <div className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <label className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
          {label} <span className="text-error">*</span>
        </label>
        {uploaded ? (
          <span
            className="font-body"
            style={{ fontSize: "11px", color: "#2D7A4F", fontWeight: 500, background: "#E8F5EE", borderRadius: "8px", padding: "2px 8px" }}
          >
            {t("Uploaded")}
          </span>
        ) : (
          <span className="font-body text-muted-foreground" style={{ fontSize: "11px" }}>{t("Required")}</span>
        )}
      </div>
      <div
        className="rounded-xl relative overflow-hidden flex flex-col items-center justify-center gap-3"
        style={{
          height: "130px",
          border: uploaded ? "2px solid #2D7A4F" : "2px dashed #E5DFD0",
          background: uploaded ? "linear-gradient(135deg, #E5DFD0 0%, #D5CCB8 100%)" : "#F5F1E8",
        }}
      >
        {uploaded ? (
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="#2D7A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <>
            <div className="bg-muted rounded-xl flex items-center justify-center" style={{ width: "40px", height: "40px" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-primary font-body text-center px-4" style={{ fontSize: "13px", fontWeight: 600 }}>
              {t("Take Photo or Choose from Gallery")}
            </span>
          </>
        )}
        <input
          name={name}
          type="file"
          accept="image/*"
          capture="environment"
          required
          onChange={(e) => onChange(!!e.target.files?.length)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label={label}
        />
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
    <form action={submitCnic} className="flex flex-col">
      {/* CNIC number */}
      <div className="mb-4">
        <label htmlFor="cnic_number" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
          {t("cnic.number")} <span className="text-error">*</span>
        </label>
        <input
          id="cnic_number"
          name="cnic_number"
          inputMode="numeric"
          placeholder="35202-1234567-1"
          required
          className={fieldBox}
          style={fieldBoxStyle}
        />
      </div>

      <CnicUploadBox name="front" label={t("cnic.front")} uploaded={front} onChange={setFront} />
      <CnicUploadBox name="back" label={t("cnic.back")} uploaded={back} onChange={setBack} />

      {/* Consent */}
      <label className="flex items-start gap-3 mb-7 cursor-pointer">
        <input
          name="consent"
          type="checkbox"
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5"
          style={{ width: "18px", height: "18px", flexShrink: 0 }}
        />
        <span className="text-foreground font-body" style={{ fontSize: "13px", lineHeight: "1.6" }}>
          {t("cnic.consent")}
        </span>
      </label>

      <button
        disabled={!canSubmit}
        className="w-full rounded-lg flex items-center justify-center font-body disabled:cursor-not-allowed"
        style={{
          height: "54px",
          fontWeight: 600,
          fontSize: "16px",
          background: canSubmit ? "#0F3D3A" : "#E5DFD0",
          color: canSubmit ? "#FAF6EC" : "#6B665C",
        }}
      >
        {t("cnic.submit")}
        <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {!canSubmit && (
        <p className="text-muted-foreground text-center mt-2 font-body" style={{ fontSize: "12px" }}>
          {t("Upload both CNIC photos and check the box to continue.")}
        </p>
      )}
    </form>
  );
}
