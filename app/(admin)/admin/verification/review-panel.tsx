"use client";
import { useState } from "react";
import { decideVerification } from "../actions";
import { t } from "@/lib/i18n";

type Applicant = {
  id: string;
  full_name: string | null;
  date_of_birth: string | null;
  gender: string | null;
  city: string | null;
  father_name: string | null;
  sect: string | null;
  sub_lineage: string | null;
  education: string | null;
  profession: string | null;
  family_intro: string | null;
  frontUrl: string;
  backUrl: string;
};

export function ReviewPanel({ applicant }: { applicant: Applicant }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function decide(d: "approved" | "rejected" | "flagged") {
    setBusy(true); await decideVerification(applicant.id, d, note); setBusy(false); setNote("");
  }
  return (
    <div className="p-6 flex flex-col gap-4">
      <h2 className="font-headings text-lg">{applicant.full_name}</h2>
      <div className="grid grid-cols-2 gap-3">
        <img src={applicant.frontUrl} alt="CNIC front" className="h-40 object-cover rounded border" />
        <img src={applicant.backUrl} alt="CNIC back" className="h-40 object-cover rounded border" />
      </div>
      <div className="grid grid-cols-3 gap-2 text-sm bg-[#faf9f5] border rounded p-3">
        <div><div className="text-[10px] uppercase text-muted-foreground">{t("admin.submittedName")}</div>{applicant.full_name}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">DOB</div>{applicant.date_of_birth}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">City</div>{applicant.city}</div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-sm bg-[#faf9f5] border rounded p-3">
        <div className="col-span-3 text-[10px] uppercase text-muted-foreground font-semibold">{t("Family background")}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">{t("Father's name")}</div>{applicant.father_name}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">{t("Sect")}</div>{applicant.sect}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">{t("Sub-lineage (Zaat)")}</div>{applicant.sub_lineage}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">{t("Education")}</div>{applicant.education}</div>
        <div><div className="text-[10px] uppercase text-muted-foreground">{t("Profession")}</div>{applicant.profession}</div>
        {applicant.family_intro && (
          <div className="col-span-3">
            <div className="text-[10px] uppercase text-muted-foreground">{t("Family intro")}</div>
            <p className="text-sm">{applicant.family_intro}</p>
          </div>
        )}
      </div>
      <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional note for audit trail…" className="border rounded p-2 text-sm" />
      <div className="flex gap-2">
        <button disabled={busy} onClick={() => decide("approved")} className="flex-1 py-2.5 rounded bg-primary text-white font-semibold">{t("admin.approve")}</button>
        <button disabled={busy} onClick={() => decide("rejected")} className="flex-1 py-2.5 rounded border border-error/40 text-error font-semibold">{t("admin.reject")}</button>
        <button disabled={busy} onClick={() => decide("flagged")} className="flex-1 py-2.5 rounded border border-warning/40 text-warning font-semibold">{t("admin.flag")}</button>
      </div>
    </div>
  );
}
