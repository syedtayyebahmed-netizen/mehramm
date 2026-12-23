import { PreferencesForm } from "./preferences-form";
import { StepHeader } from "@/components/step-header";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { t } from "@/lib/i18n";

export default async function Preferences({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper">
      <StepHeader step={4} backHref="/onboarding/family" saved />

      <div className="flex flex-1 flex-col px-[22px] pb-8 pt-3">
        <Headline emphasis={t("looking for?")}>{t("Who are you")}</Headline>
        <p className="mt-2.5 text-[13px] leading-normal text-subtle">
          {t("These choices help us show better profiles. They are preferences, not strict rules.")}
        </p>

        {error && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("Please complete all fields correctly.")}</Note>
          </div>
        )}

        <PreferencesForm />
      </div>
    </main>
  );
}
