"use client";
import { useState } from "react";
import { ChevronDown, Plus, Send, X } from "lucide-react";
import { saveMatchPreferences } from "../../actions";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { RangeSlider } from "@/components/ui/range-slider";
import { Segmented } from "@/components/ui/segmented";
import { SECT_OPTIONS, EDUCATION_OPTIONS, CITY_OPTIONS } from "@/lib/validation";
import { t } from "@/lib/i18n";

const chevron = <ChevronDown className="pointer-events-none size-4" aria-hidden="true" />;

const MARITAL_STATUS_OPTIONS = [
  { value: "never_married", label: t("Never married") },
  { value: "divorced", label: t("Divorced") },
  { value: "widowed", label: t("Widowed") },
  { value: "khula", label: t("Khula") },
] as const;

const labelClass = "mx-1 mb-[7px] flex items-baseline justify-between text-[12.5px] font-medium text-body";

export function PreferencesForm() {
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
    <form action={saveMatchPreferences} className="flex flex-1 flex-col">
      <div className="mt-3.5" role="group" aria-labelledby="pref_looking_for_label">
        <p id="pref_looking_for_label" className={labelClass}>{t("Looking for")}</p>
        <Segmented
          name="pref_looking_for"
          defaultValue="female"
          required
          options={[
            { value: "male", label: t("Men") },
            { value: "female", label: t("Women") },
          ]}
        />
      </div>

      <div className="mt-[18px]">
        <RangeSlider
          label={t("Preferred age range")}
          minName="pref_age_min"
          maxName="pref_age_max"
          min={18}
          max={60}
          defaultValue={[25, 35]}
        />
      </div>

      <div className="mt-[18px]">
        <p className={labelClass}>{t("Preferred cities")}</p>
        <div className="flex flex-wrap gap-1.5">
          {cities.map((city) => (
            <span
              key={city}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-ink py-2 pl-[13px] pr-2.5 text-[12.5px] text-white"
            >
              <span className="truncate">{city}</span>
              <button
                type="button"
                onClick={() => removeCity(city)}
                aria-label={`${t("Remove")} ${city}`}
                className="grid size-5 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="size-3" aria-hidden="true" />
              </button>
              <input type="hidden" name="pref_cities" value={city} />
            </span>
          ))}

          {!showCityPicker && remainingCities.length > 0 && (
            <button
              type="button"
              onClick={() => setShowCityPicker(true)}
              className="inline-flex items-center gap-1 rounded-full px-[13px] py-2 text-[12.5px] text-rose-strong outline-1 -outline-offset-1 outline-dashed outline-subtle focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Plus className="size-3" aria-hidden="true" />
              {t("Add city")}
            </button>
          )}
        </div>

        {showCityPicker && (
          <Field label={t("Add city")} htmlFor="pref_city_picker" trailing={chevron}>
            <select
              id="pref_city_picker"
              autoFocus
              defaultValue=""
              onChange={(e) => addCity(e.target.value)}
              onBlur={() => setShowCityPicker(false)}
              className="appearance-none"
            >
              <option value="" disabled>{t("Select")}</option>
              {remainingCities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Field label={t("Sect preference")} htmlFor="pref_sect" aside={t("Optional")} trailing={chevron}>
          <select id="pref_sect" name="pref_sect" defaultValue="" className="appearance-none">
            <option value="">{t("No preference")}</option>
            {SECT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </Field>
        <Field label={t("Minimum education")} htmlFor="pref_min_education" aside={t("Optional")} trailing={chevron}>
          <select id="pref_min_education" name="pref_min_education" defaultValue="" className="appearance-none">
            <option value="">{t("No preference")}</option>
            {EDUCATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label={t("Sub-lineage preference")} htmlFor="pref_sub_lineage" aside={t("Optional")}>
        <input id="pref_sub_lineage" name="pref_sub_lineage" />
      </Field>

      <Field label={t("Preferred marital status")} htmlFor="pref_marital_status" aside={t("Optional")} trailing={chevron}>
        <select id="pref_marital_status" name="pref_marital_status" defaultValue="" className="appearance-none">
          <option value="">{t("No preference")}</option>
          {MARITAL_STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </Field>

      <div className="mt-auto pt-6">
        <Button type="submit" variant="rose">
          <Send className="size-4" aria-hidden="true" />
          {t("Submit for Review")}
        </Button>
      </div>
    </form>
  );
}
