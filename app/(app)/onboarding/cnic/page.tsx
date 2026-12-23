import { StepHeader } from "@/components/step-header";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { UploadForm } from "./upload-form";
import { t } from "@/lib/i18n";

export default async function Cnic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper">
      <StepHeader step={2} backHref="/onboarding/basic" saved />

      <div className="flex flex-1 flex-col px-[22px] pb-8 pt-3">
        <Headline emphasis={t("identity")}>{t("Confirm your")}</Headline>
        <p className="mt-2.5 text-[13.5px] leading-normal text-subtle">{t("cnic.help")}</p>

        {error === "duplicate" && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("cnic.error.duplicate")}</Note>
          </div>
        )}
        {error === "generic" && (
          <div className="mt-4" role="alert">
            <Note tone="rose">{t("cnic.error.generic")}</Note>
          </div>
        )}

        <UploadForm />
      </div>
    </main>
  );
}
