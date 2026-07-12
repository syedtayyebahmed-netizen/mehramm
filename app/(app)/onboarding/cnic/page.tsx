import { UploadForm } from "./upload-form";
import { t } from "@/lib/i18n";

export default async function Cnic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-12 pb-3">
        <button
          type="button"
          aria-hidden="true"
          tabIndex={-1}
          className="flex items-center justify-center"
          style={{ width: "44px", height: "44px", marginLeft: "-8px" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#1C1A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-muted-foreground font-body" style={{ fontSize: "13px", fontWeight: 500 }}>{t("Draft saved")}</span>
        <div style={{ width: "44px" }}></div>
      </div>

      {/* Progress — 4-step visual; Steps 3-4 remain upcoming */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-body" style={{ fontSize: "13px", fontWeight: 600 }}>{t("Step 2 of 4")}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: "12px" }}>{t("Identity Check")}</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex-1 rounded-full" style={{ height: "4px", background: s <= 2 ? "#0F3D3A" : "#E5DFD0" }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10 max-w-md mx-auto w-full">
        <h2 className="font-headings text-foreground mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>{t("cnic.title")}</h2>
        <p className="text-muted-foreground mb-6 text-base leading-relaxed">{t("cnic.help")}</p>

        {/* Privacy note */}
        <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: "#F0F5F5", border: "1px solid #C5D9D7" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: "1px", flexShrink: 0 }}>
            <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#0F3D3A" opacity="0.7" />
          </svg>
          <div>
            <p className="text-primary font-body" style={{ fontSize: "13px", lineHeight: "1.5", fontWeight: 500 }}>
              {t("We use your CNIC only to check your identity. It is never shown to other members.")}
            </p>
            <p className="text-muted-foreground font-body mt-1" style={{ fontSize: "12px", lineHeight: "1.5" }}>
              {t("CNIC confirms identity. It does not confirm sect or family lineage.")}
            </p>
          </div>
        </div>

        {error === "duplicate" && <p className="text-error text-sm mb-4">{t("cnic.error.duplicate")}</p>}
        {error === "generic" && <p className="text-error text-sm mb-4">{t("cnic.error.generic")}</p>}

        <UploadForm />
      </div>
    </main>
  );
}
