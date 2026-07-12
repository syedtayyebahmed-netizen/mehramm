import { setAccountType } from "../../actions";
import { t } from "@/lib/i18n";

export default function AccountType() {
  return (
    <main className="p-5 flex flex-col gap-4">
      <h1 className="text-lg font-semibold">{t("account.title")}</h1>
      <form action={async () => { "use server"; await setAccountType("self"); }}>
        <button className="w-full text-left border-2 border-teal bg-teal-tint rounded-xl p-4">
          <div className="font-semibold">{t("account.self")}</div>
          <div className="text-sm text-muted mt-1">{t("account.self.desc")}</div>
        </button>
      </form>
      <form action={async () => { "use server"; await setAccountType("guardian"); }}>
        <button className="w-full text-left border border-black/15 bg-white rounded-xl p-4">
          <div className="font-semibold">{t("account.guardian")}</div>
          <div className="text-sm text-muted mt-1">{t("account.guardian.desc")}</div>
        </button>
      </form>
    </main>
  );
}
