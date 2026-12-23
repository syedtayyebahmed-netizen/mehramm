import { Info, User, Users } from "lucide-react";
import { setAccountType } from "../../actions";
import { StepHeader } from "@/components/step-header";
import { Headline } from "@/components/ui/headline";
import { Note } from "@/components/ui/note";
import { t } from "@/lib/i18n";

const card =
  "flex w-full items-start gap-3 rounded-[22px] bg-surface p-4 text-left shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow hover:shadow-[inset_0_0_0_1.8px_var(--color-ink),0_10px_24px_#17131A12] focus-visible:shadow-[inset_0_0_0_1.8px_var(--color-ink),0_10px_24px_#17131A12] focus-visible:outline-none";

function Choice({
  action,
  palette,
  icon,
  title,
  desc,
}: {
  action: () => Promise<void>;
  palette: 1 | 4;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <form action={action}>
      <button type="submit" className={card}>
        <span
          aria-hidden="true"
          className={`aura aura-${palette} flex size-12 shrink-0 items-center justify-center rounded-2xl text-white`}
        >
          <span className="relative z-10 flex">{icon}</span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15.5px] font-semibold text-ink">{title}</span>
          <span className="mt-[3px] block text-[12.5px] leading-[1.45] text-subtle">{desc}</span>
        </span>
        <span aria-hidden="true" className="mt-0.5 size-[22px] shrink-0 rounded-full shadow-[inset_0_0_0_1.5px_var(--color-faint)]" />
      </button>
    </form>
  );
}

export default function AccountType() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper pb-8">
      <StepHeader step={0} backHref="/welcome" />

      <div className="flex flex-1 flex-col px-[22px] pt-3">
        <Headline emphasis={t("for?")}>{t("Who is this profile")}</Headline>
        <p className="mt-2.5 text-sm leading-normal text-subtle">
          {t("Choose one option below. Both are equally supported.")}
        </p>

        <div className="mt-[22px] flex flex-col gap-2.5">
          <Choice
            action={async () => {
              "use server";
              await setAccountType("self");
            }}
            palette={1}
            icon={<User className="size-6" />}
            title={t("account.self")}
            desc={t("account.self.desc")}
          />
          <Choice
            action={async () => {
              "use server";
              await setAccountType("guardian");
            }}
            palette={4}
            icon={<Users className="size-6" />}
            title={t("account.guardian")}
            desc={t("account.guardian.desc")}
          />
          <div className="mt-1">
            <Note tone="sand" icon={<Info className="mt-px size-4" aria-hidden="true" />}>
              {t("You can manage multiple profiles. Guardian-managed profiles are clearly marked for privacy.")}
            </Note>
          </div>
        </div>
      </div>
    </main>
  );
}
