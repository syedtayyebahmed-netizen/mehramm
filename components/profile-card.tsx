import Link from "next/link";
import { t } from "@/lib/i18n";
import { ShortlistButton } from "@/components/shortlist-button";

interface ProfileCardProps {
  id: string;
  masked_name: string | null;
  age: number | null;
  city: string | null;
  gender: string | null;
  isSaved?: boolean;
}

export function ProfileCard({ id, masked_name, age, city, isSaved }: ProfileCardProps) {
  return (
    <div
      className="bg-surface rounded-xl p-4"
      style={{ border: "1px solid #E5DFD0", boxShadow: "0 2px 8px rgba(15,61,58,0.05)", position: "relative" }}
    >
      {/* Shortlist button — deliberately OUTSIDE the Link below (interactive content cannot nest inside an <a>) */}
      <div className="absolute" style={{ top: "10px", right: "10px", zIndex: 1 }}>
        <ShortlistButton profileId={id} isSaved={!!isSaved} />
      </div>

      <Link href={`/profile/${id}`} className="block" style={{ paddingRight: "36px" }}>
        <div className="flex gap-4">
          {/* Privacy photo placeholder */}
          <div
            className="rounded-xl bg-muted flex items-center justify-center"
            style={{ width: "72px", height: "84px", flexShrink: 0, background: "linear-gradient(135deg, #E8F0EF, #C5D9D7)" }}
          >
            <div className="flex flex-col items-center gap-1">
              <div className="bg-primary rounded-full flex items-center justify-center" style={{ width: "32px", height: "32px" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC" opacity="0.9" />
                  <rect x="9" y="12" width="6" height="5" rx="1" fill="#0F3D3A" />
                  <path d="M10 12V10.5a2 2 0 014 0V12" stroke="#0F3D3A" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-primary font-body" style={{ fontSize: "9px", fontWeight: 600, opacity: 0.7 }}>Private</span>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col flex-1 gap-1">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-foreground font-body" style={{ fontSize: "16px", fontWeight: 700 }}>{masked_name}</span>
                <div className="flex items-center rounded-full" style={{ background: "#E8F5EE", border: "1px solid #A8D5BC", paddingLeft: "5px", paddingRight: "5px", paddingTop: "2px", paddingBottom: "2px", gap: "3px" }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" stroke="#2D7A4F" strokeWidth="1.5" fill="rgba(45,122,79,0.12)" />
                    <path d="M9 12l2 2 4-4" stroke="#2D7A4F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-success font-body" style={{ fontSize: "9px", fontWeight: 600 }}>{t("Verified")}</span>
                </div>
              </div>
              <span className="text-muted-foreground font-body" style={{ fontSize: "13px" }}>{age} yrs · {city}</span>
            </div>
          </div>
        </div>

        {/* Preference match note + CTA */}
        <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: "1px solid #EDE8DC" }}>
          <span className="text-muted-foreground font-body" style={{ fontSize: "11px" }}>
            {t("Fits your preferences")}
          </span>
          <span className="text-primary font-body" style={{ fontSize: "13px", fontWeight: 600, minHeight: "36px", display: "flex", alignItems: "center" }}>
            {t("View Profile")}
          </span>
        </div>
      </Link>
    </div>
  );
}
