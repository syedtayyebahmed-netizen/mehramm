import { UploadForm } from "./upload-form";
import { t } from "@/lib/i18n";

export default async function Cnic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="p-5">
      <div className="flex gap-1 mb-3">
        <div className="flex-1 h-1 rounded bg-teal" /><div className="flex-1 h-1 rounded bg-teal" /><div className="flex-1 h-1 rounded bg-black/10" /><div className="flex-1 h-1 rounded bg-black/10" />
      </div>
      <p className="text-xs text-muted mb-1">Step 2 of 4 — {t("cnic.title")}</p>
      <p className="text-sm text-muted mb-3">{t("cnic.help")}</p>
      {error === "duplicate" && <p className="text-error text-sm mb-3">{t("cnic.error.duplicate")}</p>}
      {error === "generic" && <p className="text-error text-sm mb-3">{t("cnic.error.generic")}</p>}
      <UploadForm />
    </main>
  );
}
