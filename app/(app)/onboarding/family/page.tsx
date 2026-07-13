import { saveFamilyBackground } from "../../actions";
import { SECT_OPTIONS, EDUCATION_OPTIONS } from "@/lib/validation";
import { t } from "@/lib/i18n";

const fieldBox = "bg-input rounded-lg px-4 w-full text-foreground text-base font-body";
const fieldBoxStyle = { height: "52px", border: "1.5px solid #E5DFD0" } as const;
const chevron = (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    className="pointer-events-none absolute"
    style={{ right: "16px", top: "50%", transform: "translateY(-50%)" }}
  >
    <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function Family({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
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

      {/* Progress — 4-step visual; Step 3 of 4 */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-body" style={{ fontSize: "13px", fontWeight: 600 }}>{t("Step 3 of 4")}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: "12px" }}>{t("Family Background")}</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex-1 rounded-full" style={{ height: "4px", background: s <= 3 ? "#0F3D3A" : "#E5DFD0" }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10 max-w-md mx-auto w-full">
        <h2 className="font-headings text-foreground mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>{t("Family Background")}</h2>
        <p className="text-muted-foreground mb-6 text-base leading-relaxed">
          {t("This information helps families learn more about you.")}
        </p>

        {/* Lineage disclaimer */}
        <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: "#FEF3E2", border: "1px solid #F0D5A8" }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: "1px", flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#C17D2B" strokeWidth="1.5" />
            <path d="M12 8v4M12 16h.01" stroke="#C17D2B" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <p className="font-body" style={{ fontSize: "13px", lineHeight: "1.5", color: "#C17D2B" }}>
            {t("Mehramm does not officially verify lineage or family information.")}
          </p>
        </div>

        {error && <p className="text-error text-sm mb-4">{t("Please complete all fields correctly.")}</p>}

        <form action={saveFamilyBackground} className="flex flex-col">
          {/* Father's name */}
          <div className="mb-4">
            <label htmlFor="father_name" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("Father's name")} <span className="text-error">*</span>
            </label>
            <input id="father_name" name="father_name" required className={fieldBox} style={fieldBoxStyle} />
          </div>

          {/* Sect */}
          <div className="mb-4">
            <label htmlFor="sect" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("Sect")} <span className="text-error">*</span>
            </label>
            <div className="relative">
              <select id="sect" name="sect" required defaultValue="" className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
                <option value="" disabled>{t("Select")}</option>
                {SECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {chevron}
            </div>
          </div>

          {/* Sub-lineage */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <label htmlFor="sub_lineage" className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t("Sub-lineage (Zaat)")}
              </label>
              <span className="text-muted-foreground font-body" style={{ fontSize: "11px", background: "#EDE8DC", borderRadius: "6px", padding: "2px 7px" }}>
                {t("Optional · Shared by member")}
              </span>
            </div>
            <input id="sub_lineage" name="sub_lineage" className={fieldBox} style={fieldBoxStyle} />
          </div>

          {/* Education */}
          <div className="mb-4">
            <label htmlFor="education" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("Education")} <span className="text-error">*</span>
            </label>
            <div className="relative">
              <select id="education" name="education" required defaultValue="" className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
                <option value="" disabled>{t("Select")}</option>
                {EDUCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {chevron}
            </div>
          </div>

          {/* Profession */}
          <div className="mb-4">
            <label htmlFor="profession" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("Profession")} <span className="text-error">*</span>
            </label>
            <input id="profession" name="profession" required className={fieldBox} style={fieldBoxStyle} />
          </div>

          {/* Family introduction */}
          <div className="mb-2">
            <div className="flex items-center gap-2 mb-2">
              <label htmlFor="family_intro" className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t("Short family introduction")}
              </label>
              <span className="text-muted-foreground font-body" style={{ fontSize: "11px", background: "#EDE8DC", borderRadius: "6px", padding: "2px 7px" }}>
                {t("Optional")}
              </span>
            </div>
            <textarea
              id="family_intro"
              name="family_intro"
              maxLength={300}
              className="bg-input rounded-xl px-4 py-3 w-full text-foreground font-body"
              style={{ minHeight: "96px", border: "1.5px solid #E5DFD0", fontSize: "15px", lineHeight: "1.6" }}
            />
          </div>
          <p className="text-muted-foreground font-body mb-1" style={{ fontSize: "13px", lineHeight: "1.5" }}>
            {t("Do not add your mobile number or other contact details here — only family and background information. This is shown publicly before contact.")}
          </p>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body mt-6"
            style={{ height: "54px", fontWeight: 600, fontSize: "16px" }}
          >
            {t("Save and Continue")}
            <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </div>
    </main>
  );
}
