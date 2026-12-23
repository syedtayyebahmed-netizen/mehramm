import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { ProfileCard } from "@/components/profile-card";
import { BottomNav } from "@/components/bottom-nav";
import { Headline } from "@/components/ui/headline";
import { Segmented } from "@/components/ui/segmented";
import { Field } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { resolveSearchGender } from "@/lib/search-gender";

export default async function Search({ searchParams }: { searchParams: Promise<{ gender?: string; city?: string }> }) {
  const { gender: genderParam, city = "" } = await searchParams;
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  // Owner-only read of the caller's own preference (default when no ?gender param).
  const { data: me } = user
    ? await supabase.from("profiles").select("pref_looking_for").eq("id", user.id).single()
    : { data: null };
  const gender = resolveSearchGender(genderParam, me?.pref_looking_for);
  let query = supabase
    .from("public_profiles")
    .select("id, masked_name, age, city, gender, sect, profession, sub_lineage")
    .eq("gender", gender);
  if (city) query = query.ilike("city", `%${city}%`);
  const { data: results } = await query;
  const count = results?.length ?? 0;

  const { data: saved } = user
    ? await supabase.from("shortlists").select("profile_id").eq("member_id", user.id)
    : { data: [] };
  const savedSet = new Set((saved ?? []).map((s) => s.profile_id));

  // Removing the city chip = same URL without the `city` param.
  const withoutCity = `/search?${new URLSearchParams({ gender }).toString()}`;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper px-[22px] pb-6 pt-10 font-body">
      <Headline>{t("search.title")}</Headline>

      {/* Filters — only fields we store: gender + city */}
      <form className="mt-4 flex flex-col">
        <div role="radiogroup" aria-labelledby="gender-label">
          <div className="mx-1 mb-[7px] text-[12.5px] font-medium text-body" id="gender-label">
            {t("search.lookingFor")}
          </div>
          <Segmented
            name="gender"
            defaultValue={gender}
            options={[
              { value: "female", label: t("search.women") },
              { value: "male", label: t("search.men") },
            ]}
          />
        </div>
        <Field label={t("search.city")} htmlFor="city">
          <input id="city" name="city" defaultValue={city} />
        </Field>
        <div className="mt-4">
          <Button type="submit" variant="ink">
            {t("search.apply")}
          </Button>
        </div>
      </form>

      {city ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Link
            href={withoutCity}
            aria-label={`${t("Remove filter")}: ${city}`}
            className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-rose-tint px-3 py-1.5 text-[12.5px] font-medium text-rose-ink"
          >
            <span className="truncate">{city}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
        </div>
      ) : null}

      <p className="mx-0.5 mb-2.5 mt-4 text-[12.5px] text-subtle">
        <b className="font-semibold text-ink">{count}</b> {count === 1 ? t("search.matchCountOne") : t("search.matchCount")}
      </p>

      {count === 0 ? (
        <p className="text-[13px] text-subtle">{t("search.empty")}</p>
      ) : (
        <div className="flex flex-col gap-2">
          {results!.map((p) => (
            <ProfileCard key={p.id} {...p} variant="row" isSaved={savedSet.has(p.id)} />
          ))}
        </div>
      )}

      {/* Space so the sticky tab bar never covers content */}
      <div className="h-24" />
      <BottomNav active="search" />
    </main>
  );
}
