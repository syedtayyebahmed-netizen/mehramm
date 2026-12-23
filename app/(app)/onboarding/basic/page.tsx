import { saveBasicDetails } from "../../actions";
import { StepHeader } from "@/components/step-header";
import { Button } from "@/components/ui/button";
import { ChipGroup } from "@/components/ui/chip-group";
import { Field } from "@/components/ui/field";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { Segmented } from "@/components/ui/segmented";
import { t } from "@/lib/i18n";

export default async function Basic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper">
      <StepHeader step={1} backHref="/onboarding/account-type" saved />

      <form action={saveBasicDetails} className="flex flex-1 flex-col px-[22px] pb-8 pt-3">
        <Headline emphasis={t("details")}>{t("Basic")}</Headline>

        {error && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("Please complete all fields correctly.")}</Note>
          </div>
        )}

        <div className="mt-2">
          <Field label={t("basic.fullName")} htmlFor="full_name" aside={t("Hidden until you both accept")}>
            <input id="full_name" name="full_name" required autoComplete="name" />
          </Field>
          <Field label={t("basic.dob")} htmlFor="date_of_birth">
            <input id="date_of_birth" name="date_of_birth" type="date" required />
          </Field>

          <div className="mt-3.5" role="radiogroup" aria-labelledby="gender-label">
            <p id="gender-label" className="mx-1 mb-[7px] text-[12.5px] font-medium text-body">{t("basic.gender")}</p>
            <Segmented
              name="gender"
              required
              defaultValue="male"
              options={[
                { value: "male", label: t("Male") },
                { value: "female", label: t("Female") },
              ]}
            />
          </div>

          <div className="mt-3.5" role="radiogroup" aria-labelledby="marital-label">
            <p id="marital-label" className="mx-1 mb-[7px] text-[12.5px] font-medium text-body">{t("basic.marital")}</p>
            <ChipGroup
              name="marital_status"
              defaultValue="never_married"
              options={[
                { value: "never_married", label: t("Never Married") },
                { value: "divorced", label: t("Divorced") },
                { value: "widowed", label: t("Widowed") },
                { value: "khula", label: t("Khula") },
              ]}
            />
          </div>

          <Field label={t("basic.city")} htmlFor="city">
            <input id="city" name="city" required autoComplete="address-level2" />
          </Field>
        </div>

        <div className="mt-auto pt-6">
          <Button type="submit" variant="ink">{t("basic.continue")}</Button>
        </div>
      </form>
    </main>
  );
}
