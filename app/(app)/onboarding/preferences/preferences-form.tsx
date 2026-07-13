"use client";
import { useState } from "react";
import { saveMatchPreferences } from "../../actions";
import { SECT_OPTIONS, EDUCATION_OPTIONS, CITY_OPTIONS } from "@/lib/validation";
import { t } from "@/lib/i18n";

const fieldBox = "bg-input rounded-lg px-4 w-full text-foreground text-base font-body";
const fieldBoxStyle = { height: "48px", border: "1.5px solid #E5DFD0" } as const;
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

const MARITAL_STATUS_OPTIONS = [
  { value: "never_married", label: t("Never married") },
  { value: "divorced", label: t("Divorced") },
  { value: "widowed", label: t("Widowed") },
  { value: "khula", label: t("Khula") },
] as const;

export function PreferencesForm() {
  const [lookingFor, setLookingFor] = useState<"male" | "female">("female");
  const [ageMin, setAgeMin] = useState(25);
  const [ageMax, setAgeMax] = useState(35);
  const [cities, setCities] = useState<string[]>([]);
  const [showCityPicker, setShowCityPicker] = useState(false);

  const remainingCities = CITY_OPTIONS.filter((c) => !cities.includes(c));

  function addCity(city: string) {
    if (!city || cities.includes(city)) return;
    setCities((prev) => [...prev, city]);
    setShowCityPicker(false);
  }

  function removeCity(city: string) {
    setCities((prev) => prev.filter((c) => c !== city));
  }

  return (
    <form action={saveMatchPreferences} className="flex flex-col">
      {/* Helper note */}
      <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: "#F0F5F5", border: "1px solid #C5D9D7" }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: "1px", flexShrink: 0 }}>
          <circle cx="12" cy="12" r="10" stroke="#0F3D3A" strokeWidth="1.5" />
          <path d="M12 8v4M12 16h.01" stroke="#0F3D3A" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="text-primary font-body" style={{ fontSize: "13px", lineHeight: "1.5" }}>
          {t("These choices help us show better profiles. They are preferences, not strict rules.")}
        </p>
      </div>

      {/* Looking for */}
      <div className="mb-5">
        <label className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
          {t("Looking for")}
        </label>
        <div className="flex gap-3">
          {(
            [
              { value: "male" as const, label: t("Men") },
              { value: "female" as const, label: t("Women") },
            ]
          ).map((g) => {
            const active = lookingFor === g.value;
            return (
              <button
                key={g.value}
                type="button"
                onClick={() => setLookingFor(g.value)}
                className="flex-1 rounded-lg flex items-center justify-center font-body"
                style={{
                  height: "48px",
                  border: active ? "2px solid #0F3D3A" : "1.5px solid #E5DFD0",
                  background: active ? "#F0F5F5" : "#F5F1E8",
                  fontWeight: active ? 600 : 400,
                  color: active ? "#0F3D3A" : "#6B665C",
                  fontSize: "15px",
                }}
              >
                {g.label}
              </button>
            );
          })}
        </div>
        <input type="hidden" name="pref_looking_for" value={lookingFor} />
      </div>

      {/* Age range */}
      <div className="mb-5">
        <label className="text-foreground font-body mb-3 block" style={{ fontSize: "14px", fontWeight: 500 }}>
          {t("Preferred age range")}
        </label>
        <div className="flex items-center gap-3">
          <input
            type="number"
            name="pref_age_min"
            min={18}
            max={99}
            value={ageMin}
            onChange={(e) => setAgeMin(Number(e.target.value))}
            className={`${fieldBox} text-center`}
            style={{ ...fieldBoxStyle, fontWeight: 500 }}
            aria-label={t("Preferred age range") + " " + t("to")}
          />
          <span className="text-muted-foreground font-body" style={{ fontSize: "14px" }}>
            {t("to")}
          </span>
          <input
            type="number"
            name="pref_age_max"
            min={18}
            max={99}
            value={ageMax}
            onChange={(e) => setAgeMax(Number(e.target.value))}
            className={`${fieldBox} text-center`}
            style={{ ...fieldBoxStyle, fontWeight: 500 }}
          />
        </div>
      </div>

      {/* City preference */}
      <div className="mb-5">
        <label className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
          {t("Preferred cities")}
        </label>
        <div className="flex flex-wrap gap-2 mb-2">
          {cities.map((city) => (
            <div key={city} className="flex items-center gap-1 rounded-full px-3 py-1.5 bg-secondary" style={{ border: "1.5px solid #0F3D3A" }}>
              <span className="text-primary font-body" style={{ fontSize: "13px", fontWeight: 500 }}>
                {city}
              </span>
              <button
                type="button"
                onClick={() => removeCity(city)}
                aria-label={`${t("Remove")} ${city}`}
                style={{ width: "16px", height: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="#0F3D3A" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
              <input type="hidden" name="pref_cities" value={city} />
            </div>
          ))}

          {!showCityPicker && remainingCities.length > 0 && (
            <button
              type="button"
              onClick={() => setShowCityPicker(true)}
              className="rounded-full px-3 py-1.5 flex items-center gap-1"
              style={{ border: "1.5px dashed #E5DFD0", background: "#F5F1E8" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="#6B665C" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>
                {t("Add city")}
              </span>
            </button>
          )}
        </div>

        {showCityPicker && (
          <div className="relative">
            <select
              autoFocus
              defaultValue=""
              onChange={(e) => addCity(e.target.value)}
              onBlur={() => setShowCityPicker(false)}
              className={`${fieldBox} appearance-none`}
              style={fieldBoxStyle}
              aria-label={t("Add city")}
            >
              <option value="" disabled>
                {t("Select")}
              </option>
              {remainingCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {chevron}
          </div>
        )}
      </div>

      {/* Sect preference */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <label htmlFor="pref_sect" className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
            {t("Sect preference")}
          </label>
          <span className="text-muted-foreground font-body" style={{ fontSize: "11px", background: "#EDE8DC", borderRadius: "6px", padding: "2px 7px" }}>
            {t("Optional")}
          </span>
        </div>
        <div className="relative">
          <select id="pref_sect" name="pref_sect" defaultValue="" className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
            <option value="">{t("No preference")}</option>
            {SECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {chevron}
        </div>
      </div>

      {/* Sub-lineage preference */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <label htmlFor="pref_sub_lineage" className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
            {t("Sub-lineage preference")}
          </label>
          <span className="text-muted-foreground font-body" style={{ fontSize: "11px", background: "#EDE8DC", borderRadius: "6px", padding: "2px 7px" }}>
            {t("Optional")}
          </span>
        </div>
        <input id="pref_sub_lineage" name="pref_sub_lineage" className={fieldBox} style={fieldBoxStyle} />
      </div>

      {/* Education minimum */}
      <div className="mb-5">
        <div className="flex items-center gap-2 mb-2">
          <label htmlFor="pref_min_education" className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
            {t("Minimum education")}
          </label>
          <span className="text-muted-foreground font-body" style={{ fontSize: "11px", background: "#EDE8DC", borderRadius: "6px", padding: "2px 7px" }}>
            {t("Optional")}
          </span>
        </div>
        <div className="relative">
          <select id="pref_min_education" name="pref_min_education" defaultValue="" className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
            <option value="">{t("No preference")}</option>
            {EDUCATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {chevron}
        </div>
      </div>

      {/* Marital status preference */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <label htmlFor="pref_marital_status" className="text-foreground font-body" style={{ fontSize: "14px", fontWeight: 500 }}>
            {t("Preferred marital status")}
          </label>
          <span className="text-muted-foreground font-body" style={{ fontSize: "11px", background: "#EDE8DC", borderRadius: "6px", padding: "2px 7px" }}>
            {t("Optional")}
          </span>
        </div>
        <div className="relative">
          <select id="pref_marital_status" name="pref_marital_status" defaultValue="" className={`${fieldBox} appearance-none`} style={fieldBoxStyle}>
            <option value="">{t("No preference")}</option>
            {MARITAL_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {chevron}
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body"
        style={{ height: "54px", fontWeight: 600, fontSize: "16px" }}
      >
        {t("Submit for Review")}
        <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </form>
  );
}
