import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";
import { ProfileCard } from "@/components/profile-card";
import { BottomNav } from "@/components/bottom-nav";

export default async function Search({ searchParams }: { searchParams: Promise<{ gender?: string; city?: string }> }) {
  const { gender = "female", city = "" } = await searchParams;
  const supabase = await createServerClient();
  let query = supabase.from("public_profiles").select("id, masked_name, age, city, gender").eq("gender", gender);
  if (city) query = query.ilike("city", `%${city}%`);
  const { data: results } = await query;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data: saved } = user
    ? await supabase.from("shortlists").select("profile_id").eq("member_id", user.id)
    : { data: [] };
  const savedSet = new Set((saved ?? []).map((s) => s.profile_id));

  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 bg-background">
        <h1 className="font-headings text-foreground mb-3" style={{ fontSize: "22px", fontWeight: 700 }}>
          {t("search.title")}
        </h1>
        <p className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>
          <span className="text-foreground" style={{ fontWeight: 600 }}>{results?.length ?? 0}</span>{" "}
          {t("search.matchCount")}
        </p>
      </div>

      {/* Filters — only fields we store: gender + city */}
      <form className="px-5 pb-5 flex flex-col gap-4">
        <div>
          <div className="text-foreground font-body mb-2" style={{ fontSize: "14px", fontWeight: 500 }}>
            {t("search.lookingFor")}
          </div>
          <div className="flex gap-3">
            <label
              className="flex-1 rounded-lg flex items-center justify-center font-body"
              style={{
                height: "44px",
                cursor: "pointer",
                border: gender === "female" ? "2px solid #0F3D3A" : "1.5px solid #E5DFD0",
                background: gender === "female" ? "#F0F5F5" : "#F5F1E8",
                fontWeight: gender === "female" ? 600 : 400,
                color: gender === "female" ? "#0F3D3A" : "#6B665C",
                fontSize: "14px",
              }}
            >
              <input type="radio" name="gender" value="female" defaultChecked={gender === "female"} className="hidden" />
              {t("search.women")}
            </label>
            <label
              className="flex-1 rounded-lg flex items-center justify-center font-body"
              style={{
                height: "44px",
                cursor: "pointer",
                border: gender === "male" ? "2px solid #0F3D3A" : "1.5px solid #E5DFD0",
                background: gender === "male" ? "#F0F5F5" : "#F5F1E8",
                fontWeight: gender === "male" ? 600 : 400,
                color: gender === "male" ? "#0F3D3A" : "#6B665C",
                fontSize: "14px",
              }}
            >
              <input type="radio" name="gender" value="male" defaultChecked={gender === "male"} className="hidden" />
              {t("search.men")}
            </label>
          </div>
        </div>

        <label className="block">
          <span className="text-foreground font-body mb-2 block" style={{ fontSize: "14px", fontWeight: 500 }}>
            {t("search.city")}
          </span>
          <input
            name="city"
            defaultValue={city}
            className="bg-input rounded-lg px-4 w-full text-foreground text-base font-body"
            style={{ height: "48px", border: "1.5px solid #E5DFD0" }}
          />
        </label>

        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body"
          style={{ height: "50px", fontWeight: 600, fontSize: "15px" }}
        >
          {t("search.apply")}
        </button>
      </form>

      {/* Results */}
      <div className="flex-1 px-5 flex flex-col gap-3 pb-4">
        {!results || results.length === 0 ? (
          <p className="text-muted-foreground font-body text-sm">{t("search.empty")}</p>
        ) : (
          results.map((p) => <ProfileCard key={p.id} {...p} isSaved={savedSet.has(p.id)} />)
        )}
      </div>

      <BottomNav active="search" />
    </main>
  );
}
