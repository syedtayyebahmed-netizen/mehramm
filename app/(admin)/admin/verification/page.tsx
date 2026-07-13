import { createServerClient } from "@/lib/supabase/server";
import { ReviewPanel } from "./review-panel";
import { t } from "@/lib/i18n";

export default async function VerificationQueue() {
  const supabase = await createServerClient();
  const { data: pending } = await supabase
    .from("profiles")
    .select("id, full_name, date_of_birth, gender, city, father_name, sect, sub_lineage, education, profession, family_intro")
    .eq("status", "pending_review")
    .order("updated_at");
  if (!pending || pending.length === 0) return <div className="p-8 text-muted-foreground">{t("admin.empty")}</div>;

  const first = pending[0];
  const { data: doc } = await supabase.from("cnic_documents").select("front_path, back_path").eq("profile_id", first.id).order("uploaded_at", { ascending: false }).limit(1).single();
  const frontUrl = doc ? (await supabase.storage.from("cnic-documents").createSignedUrl(doc.front_path, 300)).data?.signedUrl ?? "" : "";
  const backUrl = doc ? (await supabase.storage.from("cnic-documents").createSignedUrl(doc.back_path, 300)).data?.signedUrl ?? "" : "";

  return (
    <div className="flex">
      <div className="w-72 border-r min-h-dvh">
        <div className="p-4 font-semibold border-b">{t("admin.queue.title")}</div>
        {pending.map((p) => (
          <div key={p.id} className={`p-3 border-b text-sm ${p.id === first.id ? "bg-[#f2ede0]" : ""}`}>
            <div className="font-semibold">{p.full_name}</div>
            <div className="text-xs text-muted-foreground">{p.city}</div>
          </div>
        ))}
      </div>
      <div className="flex-1">
        <ReviewPanel applicant={{ ...first, frontUrl, backUrl }} />
      </div>
    </div>
  );
}
