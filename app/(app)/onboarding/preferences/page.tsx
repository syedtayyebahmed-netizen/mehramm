import { PreferencesForm } from "./preferences-form";
import { t } from "@/lib/i18n";

export default async function Preferences({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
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

      {/* Progress — 4-step visual; Step 4 of 4 (all filled) */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-body" style={{ fontSize: "13px", fontWeight: 600 }}>{t("Step 4 of 4")}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: "12px" }}>{t("Match Preferences")}</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex-1 rounded-full" style={{ height: "4px", background: s <= 4 ? "#0F3D3A" : "#E5DFD0" }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10 max-w-md mx-auto w-full">
        <h2 className="font-headings text-foreground mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>{t("Match Preferences")}</h2>

        {error && <p className="text-error text-sm mb-4">{t("Please complete all fields correctly.")}</p>}

        <PreferencesForm />
      </div>
    </main>
  );
}
