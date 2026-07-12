import { saveBasicDetails } from "../../actions";
import { t } from "@/lib/i18n";

const field = "mt-1 w-full border rounded-lg px-3 py-2.5 bg-white text-sm";

export default async function Basic({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="p-5">
      <div className="flex gap-1 mb-3">
        <div className="flex-1 h-1 rounded bg-teal" /><div className="flex-1 h-1 rounded bg-black/10" /><div className="flex-1 h-1 rounded bg-black/10" /><div className="flex-1 h-1 rounded bg-black/10" />
      </div>
      <p className="text-xs text-muted mb-3">Step 1 of 4 — {t("basic.title")}</p>
      {error && <p className="text-error text-sm mb-3">Please complete all fields correctly.</p>}
      <form action={saveBasicDetails} className="flex flex-col gap-3.5">
        <label className="text-sm font-medium">{t("basic.fullName")}<input name="full_name" required className={field} /></label>
        <label className="text-sm font-medium">{t("basic.dob")}<input name="date_of_birth" type="date" required className={field} /></label>
        <label className="text-sm font-medium">{t("basic.gender")}
          <select name="gender" required className={field}><option value="male">Male</option><option value="female">Female</option></select>
        </label>
        <label className="text-sm font-medium">{t("basic.marital")}
          <select name="marital_status" required className={field}>
            <option value="never_married">Never Married</option><option value="divorced">Divorced</option><option value="widowed">Widowed</option><option value="khula">Khula</option>
          </select>
        </label>
        <label className="text-sm font-medium">{t("basic.city")}<input name="city" required className={field} /></label>
        <button className="mt-2 py-3.5 rounded-[10px] bg-teal text-ivory font-semibold">{t("basic.continue")}</button>
      </form>
    </main>
  );
}
