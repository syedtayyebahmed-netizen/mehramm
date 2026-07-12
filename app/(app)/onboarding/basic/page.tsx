import { saveBasicDetails } from "../../actions";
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

export default async function Basic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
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

      {/* Progress — 4-step visual; only Step 1 fields exist in Phase 1 */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-body" style={{ fontSize: "13px", fontWeight: 600 }}>{t("Step 1 of 4")}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: "12px" }}>{t("basic.title")}</span>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex-1 rounded-full" style={{ height: "4px", background: s === 1 ? "#0F3D3A" : "#E5DFD0" }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10 max-w-md mx-auto w-full">
        <h2 className="font-headings text-foreground mb-6" style={{ fontSize: "22px", fontWeight: 700 }}>{t("basic.title")}</h2>

        {error && <p className="text-error text-sm mb-4">{t("Please complete all fields correctly.")}</p>}

        <form action={saveBasicDetails} className="flex flex-col">
          {/* Full name */}
          <div className="mb-4">
            <label htmlFor="full_name" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("basic.fullName")} <span className="text-error">*</span>
            </label>
            <input id="full_name" name="full_name" required className={fieldBox} style={fieldBoxStyle} />
          </div>

          {/* Date of birth */}
          <div className="mb-4">
            <label htmlFor="date_of_birth" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("basic.dob")} <span className="text-error">*</span>
            </label>
            <input id="date_of_birth" name="date_of_birth" type="date" required className={fieldBox} style={fieldBoxStyle} />
          </div>

          {/* Gender */}
          <div className="mb-4">
            <label htmlFor="gender" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("basic.gender")} <span className="text-error">*</span>
            </label>
            <div className="relative">
              <select id="gender" name="gender" required className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {chevron}
            </div>
          </div>

          {/* Marital status */}
          <div className="mb-4">
            <label htmlFor="marital_status" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("basic.marital")} <span className="text-error">*</span>
            </label>
            <div className="relative">
              <select id="marital_status" name="marital_status" required className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
                <option value="never_married">Never Married</option>
                <option value="divorced">Divorced</option>
                <option value="widowed">Widowed</option>
                <option value="khula">Khula</option>
              </select>
              {chevron}
            </div>
          </div>

          {/* City */}
          <div className="mb-6">
            <label htmlFor="city" className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
              {t("basic.city")} <span className="text-error">*</span>
            </label>
            <input id="city" name="city" required className={fieldBox} style={fieldBoxStyle} />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body"
            style={{ height: "54px", fontWeight: 600, fontSize: "16px" }}
          >
            {t("basic.continue")}
            <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </div>
    </main>
  );
}
