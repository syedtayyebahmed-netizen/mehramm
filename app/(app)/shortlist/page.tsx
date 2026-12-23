import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { BottomNav } from "@/components/bottom-nav";
import { ShortlistButton } from "@/components/shortlist-button";
import { Headline } from "@/components/ui/headline";
import { Segmented } from "@/components/ui/segmented";
import { AuraAvatar } from "@/components/aura-avatar";

export default async function Shortlist() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Own shortlist rows only (owner-only RLS), newest first.
  const { data: saved } = await supabase
    .from("shortlists")
    .select("profile_id, created_at")
    .eq("member_id", user.id)
    .order("created_at", { ascending: false });
  const ids = (saved ?? []).map((s) => s.profile_id);

  // Masked view only — never another member's base profiles row.
  const { data: found } = ids.length
    ? await supabase
        .from("public_profiles")
        .select("id, masked_name, age, city, gender, sect, profession")
        .in("id", ids)
    : { data: [] };
  const byId = new Map((found ?? []).map((p) => [p.id, p]));
  const profiles = ids.map((id) => byId.get(id)).filter((p) => !!p);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper px-[22px] pb-6 pt-10 font-body">
      <Headline emphasis={t("shortlist")}>{t("Your")}</Headline>

      <div className="mt-4">
        <Segmented
          name="shortlist-tab"
          defaultValue="saved"
          options={[{ value: "saved", label: `${t("Saved")} · ${profiles.length}` }]}
        />
      </div>

      {profiles.length === 0 ? (
        <p className="mt-4 text-[13px] text-subtle">{t("No saved profiles yet.")}</p>
      ) : (
        <ul className="mt-3.5 grid list-none grid-cols-2 gap-2.5 p-0">
          {profiles.map((p) => {
            const title = [p.masked_name, p.age != null ? String(p.age) : null].filter(Boolean).join(", ");
            const where = [p.city, p.profession].filter(Boolean).join(" · ");
            return (
              <li key={p.id} className="relative min-w-0 rounded-[22px] bg-surface p-1.5">
                <Link href={`/profile/${p.id}`} className="block min-w-0">
                  <AuraAvatar id={p.id} masked={p.masked_name} size="hero" className="h-[120px] rounded-[17px] text-[38px]" />
                  <div className="min-w-0 px-1.5 pb-1.5 pt-2.5">
                    <div className="truncate text-sm font-semibold text-ink">{title || t("Member")}</div>
                    {where ? <div className="mt-0.5 truncate text-[11.5px] text-subtle">{where}</div> : null}
                  </div>
                </Link>
                {/* Outside the link: interactive content cannot nest inside an <a> */}
                <div className="absolute right-3 top-3">
                  <ShortlistButton profileId={p.id} isSaved={true} />
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Space so the sticky tab bar never covers content */}
      <div className="h-24" />
      <BottomNav active="shortlist" />
    </main>
  );
}
