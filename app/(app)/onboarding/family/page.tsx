import { ChevronDown, Info } from "lucide-react";
import { saveFamilyBackground } from "../../actions";
import { StepHeader } from "@/components/step-header";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { SECT_OPTIONS, EDUCATION_OPTIONS } from "@/lib/validation";
import { t } from "@/lib/i18n";

const chevron = <ChevronDown className="pointer-events-none size-4" aria-hidden="true" />;

export default async function Family({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper">
      <StepHeader step={3} backHref="/onboarding/cnic" saved />

      <form action={saveFamilyBackground} className="flex flex-1 flex-col px-[22px] pb-8 pt-3">
        <Headline emphasis={t("background")}>{t("Family")}</Headline>
        <p className="mt-2.5 text-[13.5px] leading-normal text-subtle">
          {t("This information helps families learn more about you.")}
        </p>

        <div className="mt-4">
          <Note tone="sand" icon={<Info className="mt-px size-4 text-warning" aria-hidden="true" />}>
            {t("Mehramm does not officially verify lineage or family information.")}
          </Note>
        </div>

        {error && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("Please complete all fields correctly.")}</Note>
          </div>
        )}

        <div>
          <Field label={t("Father's name")} htmlFor="father_name">
            <input id="father_name" name="father_name" required />
          </Field>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label={t("Sect")} htmlFor="sect" trailing={chevron}>
              <select id="sect" name="sect" required defaultValue="" className="appearance-none">
                <option value="" disabled>{t("Select")}</option>
                {SECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </Field>
            <Field label={t("Sub-lineage (Zaat)")} htmlFor="sub_lineage" aside={t("Optional")}>
              <input id="sub_lineage" name="sub_lineage" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Field label={t("Education")} htmlFor="education" trailing={chevron}>
              <select id="education" name="education" required defaultValue="" className="appearance-none">
                <option value="" disabled>{t("Select")}</option>
                {EDUCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </Field>
            <Field label={t("Profession")} htmlFor="profession">
              <input id="profession" name="profession" required />
            </Field>
          </div>

          <Field label={t("Short family introduction")} htmlFor="family_intro" aside={t("Optional")}>
            <textarea id="family_intro" name="family_intro" maxLength={300} />
          </Field>
          <p className="mx-1 mt-1.5 flex gap-1.5 text-[11.5px] leading-snug text-subtle">
            <Info className="mt-px size-3.5 shrink-0 text-warning" aria-hidden="true" />
            {t("Do not add your mobile number or other contact details here — only family and background information. This is shown publicly before contact.")}
          </p>
        </div>

        <div className="mt-auto pt-6">
          <Button type="submit" variant="ink">{t("Save and Continue")}</Button>
        </div>
      </form>
    </main>
  );
}
