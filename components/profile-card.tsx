import Link from "next/link";
import { t } from "@/lib/i18n";
import { ShortlistButton } from "@/components/shortlist-button";
import { AuraAvatar } from "@/components/aura-avatar";
import { auraPalette, initialsFromMasked } from "@/lib/aura";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  id: string;
  masked_name: string | null;
  age: number | null;
  city: string | null;
  gender: string | null;
  isSaved?: boolean;
  sect?: string | null;
  profession?: string | null;
  sub_lineage?: string | null;
  education?: string | null;
  variant?: "feature" | "row";
}

const shieldIcon = (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3l7 3.2v5.6c0 4.5-3 7.9-7 9.2-4-1.3-7-4.7-7-9.2V6.2z" />
    <path d="M9 12l2.2 2.2L15.5 10" />
  </svg>
);

export function ProfileCard({
  id,
  masked_name,
  age,
  city,
  isSaved,
  sect,
  profession,
  sub_lineage,
  variant = "row",
}: ProfileCardProps) {
  const title = [masked_name, age != null ? String(age) : null].filter(Boolean).join(", ");
  const nameLine = title || t("Member");

  if (variant === "feature") {
    const sub = [profession, sect, sub_lineage].filter(Boolean).join(" · ");
    return (
      <div className="relative rounded-[28px] bg-surface p-2">
        <Link href={`/profile/${id}`} className="block min-w-0">
          <div className={cn("aura relative grid h-[118px] place-items-center rounded-[22px]", `aura-${auraPalette(id)}`)}>
            <span className="absolute left-2.5 top-2.5 z-10 flex items-center gap-[5px] whitespace-nowrap rounded-full border border-white/40 bg-ink/30 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
              {shieldIcon}
              {t("Verified")}
            </span>
            {city ? (
              <span className="absolute right-2.5 top-2.5 z-10 max-w-[45%] truncate rounded-full border border-white/40 bg-ink/30 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
                {city}
              </span>
            ) : null}
            <span className="relative z-10 font-serif text-[60px] leading-none tracking-[1px] text-white/95">
              {initialsFromMasked(masked_name)}
            </span>
          </div>
          <div className="min-w-0 py-3 pl-2.5 pr-14">
            <div className="truncate text-[17px] font-semibold tracking-[-0.4px] text-ink">{nameLine}</div>
            {sub ? <div className="mt-0.5 truncate text-[12.5px] text-subtle">{sub}</div> : null}
          </div>
        </Link>
        <div className="absolute bottom-3 right-3">
          <ShortlistButton profileId={id} isSaved={!!isSaved} />
        </div>
      </div>
    );
  }

  const where = [city, profession].filter(Boolean).join(" · ");
  const tags = [sect, sub_lineage].filter(Boolean) as string[];
  return (
    <div className="relative flex items-center gap-1 rounded-[22px] bg-surface p-2">
      <Link href={`/profile/${id}`} className="flex min-w-0 flex-1 items-center gap-3">
        <AuraAvatar id={id} masked={masked_name} size="card" />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-[5px] text-[15px] font-semibold text-ink">
            <span className="truncate">{nameLine}</span>
            <span className="shrink-0 text-success" title={t("Verified")}>
              {shieldIcon}
              <span className="sr-only">{t("Verified")}</span>
            </span>
          </div>
          {where ? <div className="mt-0.5 truncate text-xs text-subtle">{where}</div> : null}
          {tags.length > 0 ? (
            <div className="mt-1.5 flex gap-1 overflow-hidden">
              {tags.map((tag) => (
                <span key={tag} className="max-w-[45%] truncate rounded-full bg-sand px-2 py-[3px] text-[10.5px] text-body">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </Link>
      {/* Shortlist button — deliberately OUTSIDE the Link (interactive content cannot nest inside an <a>) */}
      <ShortlistButton profileId={id} isSaved={!!isSaved} />
    </div>
  );
}
