import Link from "next/link";
import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import { t } from "@/lib/i18n";

export default async function Pending() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("status").eq("id", user.id).single();
  const rejected = profile?.status === "rejected";

  return (
    <main className="font-body flex flex-col bg-background min-h-dvh">
      {/* Status bar area */}
      <div className="flex items-center px-6 pt-12 pb-4">
        <div style={{ width: "44px" }}></div>
        <div className="flex-1 flex justify-center">
          <img src="/mehramm-logo.png" alt="Mehramm" style={{ width: "36px", height: "36px", objectFit: "contain" }} />
        </div>
        <div style={{ width: "44px" }}></div>
      </div>

      <div className="flex flex-col flex-1 px-6 pb-10 max-w-md mx-auto w-full">
        {/* Status icon ring */}
        <div className="flex flex-col items-center pt-6 pb-8">
          <div className="relative mb-5">
            <div className="rounded-full flex items-center justify-center" style={{ width: "96px", height: "96px", background: "#FEF3E2", border: "3px solid #F0D5A8" }}>
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#C17D2B" strokeWidth="1.5" strokeDasharray="4 2" />
                <path d="M12 7v5l3 3" stroke="#C17D2B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {/* Pending dot */}
            <div className="absolute bottom-1 right-1 rounded-full border-2 border-background" style={{ width: "20px", height: "20px", background: "#C17D2B" }}>
              <div className="flex items-center justify-center w-full h-full">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" fill="#FAF6EC" />
                  <circle cx="5" cy="12" r="3" fill="#FAF6EC" />
                  <circle cx="19" cy="12" r="3" fill="#FAF6EC" />
                </svg>
              </div>
            </div>
          </div>

          <h1 className="font-headings text-foreground text-center mb-3" style={{ fontSize: "24px", fontWeight: 700 }}>
            {t("pending.title")}
          </h1>
          <p className="text-muted-foreground text-center text-base leading-relaxed" style={{ maxWidth: "300px" }}>
            {t("pending.body")}
          </p>
        </div>

        {rejected ? (
          <div className="rounded-xl p-4 mb-4" style={{ background: "#FEF3E2", border: "1px solid #F0D5A8" }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-warning rounded-full flex items-center justify-center" style={{ width: "22px", height: "22px" }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <path d="M12 8v4M12 16h.01" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-body" style={{ fontWeight: 600, fontSize: "14px", color: "#C17D2B" }}>{t("pending.rejected")}</span>
            </div>
            <Link
              href="/onboarding/cnic"
              className="rounded-lg flex items-center justify-center font-body w-full"
              style={{ height: "44px", background: "#C17D2B", color: "#FAF6EC", fontWeight: 600, fontSize: "14px" }}
            >
              {t("pending.reupload")}
            </Link>
          </div>
        ) : (
          <>
            {/* Progress checklist */}
            <div className="rounded-xl p-5 mb-6" style={{ background: "#F5F1E8", border: "1px solid #E5DFD0" }}>
              <p className="text-foreground font-body mb-4" style={{ fontSize: "14px", fontWeight: 600 }}>{t("Submission status")}</p>

              {[
                { label: t("pending.basic"), done: true, active: false },
                { label: t("pending.cnic"), done: true, active: false },
                { label: t("pending.review"), done: false, active: true },
                { label: t("Profile approved"), done: false, active: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 mb-3 last:mb-0">
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: "24px", height: "24px", flexShrink: 0,
                      background: item.done ? "#2D7A4F" : item.active ? "#FEF3E2" : "#EDE8DC",
                      border: item.active ? "2px solid #C17D2B" : "none",
                    }}
                  >
                    {item.done ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : item.active ? (
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C17D2B" }}></div>
                    ) : (
                      <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#B8B2A8" }}></div>
                    )}
                  </div>
                  <span
                    className="font-body"
                    style={{
                      fontSize: "14px",
                      fontWeight: item.active ? 600 : 400,
                      color: item.done ? "#2D7A4F" : item.active ? "#C17D2B" : "#6B665C",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Expected time chip */}
            <div className="flex items-center gap-2 rounded-lg px-4 py-3 mb-6" style={{ background: "#E8F0EF", border: "1px solid #C5D9D7" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" stroke="#0F3D3A" strokeWidth="1.5" />
                <path d="M12 7v5l3 3" stroke="#0F3D3A" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <p className="text-primary font-body" style={{ fontSize: "13px", lineHeight: "1.5" }}>
                {t("Expected review time: 1–2 working days. You will receive a notification.")}
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
