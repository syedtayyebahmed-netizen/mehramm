import Link from "next/link";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function Search({ searchParams }: { searchParams: Promise<{ gender?: string; city?: string }> }) {
  const { gender = "female", city = "" } = await searchParams;
  const supabase = await createServerClient();
  let query = supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("gender", gender);
  if (city) query = query.ilike("city", `%${city}%`);
  const { data: results } = await query;

  return (
    <main className="p-5">
      <div className="flex items-baseline justify-between mb-3">
        <h1 className="text-lg font-semibold">{t("search.title")}</h1>
        <span className="text-xs text-muted">{results?.length ?? 0} {t("search.matchCount")}</span>
      </div>
      <form className="flex flex-col gap-3 mb-4">
        <div>
          <div className="text-sm font-medium mb-1">{t("search.lookingFor")}</div>
          <div className="flex border rounded-lg overflow-hidden">
            <label className={`flex-1 text-center py-2 text-sm ${gender === "male" ? "bg-teal text-ivory" : ""}`}><input type="radio" name="gender" value="male" defaultChecked={gender === "male"} className="hidden" />{t("search.men")}</label>
            <label className={`flex-1 text-center py-2 text-sm ${gender === "female" ? "bg-teal text-ivory" : ""}`}><input type="radio" name="gender" value="female" defaultChecked={gender === "female"} className="hidden" />{t("search.women")}</label>
          </div>
        </div>
        <label className="text-sm font-medium">{t("search.city")}<input name="city" defaultValue={city} className="mt-1 w-full border rounded-lg px-3 py-2.5 bg-white text-sm" /></label>
        <button className="py-2.5 rounded-[10px] bg-teal text-ivory font-semibold text-sm">{t("search.apply")}</button>
      </form>
      {(!results || results.length === 0) ? (
        <p className="text-muted text-sm">{t("search.empty")}</p>
      ) : (
        <div className="flex flex-col gap-2.5">
          {results.map((p) => (
            <Link key={p.id} href={`/profile/${p.id}`} className="border rounded-xl p-3 flex gap-3 bg-white">
              <div className="w-12 h-12 rounded-full flex-none bg-gradient-to-br from-teal to-[#1a5750]" />
              <div>
                <div className="font-semibold text-sm">{p.masked_name}, {p.age}</div>
                <div className="text-xs text-muted">{p.city}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
