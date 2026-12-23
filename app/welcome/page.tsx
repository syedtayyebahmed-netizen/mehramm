import Link from "next/link";
import { Lock, ShieldCheck, Users } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { AuraAvatar } from "@/components/aura-avatar";
import { Headline } from "@/components/ui/headline";
import { GoogleIcon } from "@/components/google-icon";
import { t } from "@/lib/i18n";


// Decorative sample cards: fixed made-up initials, no real data.
function SampleCard({ initials, id, name, meta, className }: { initials: string; id: string; name: string; meta: string; className: string }) {
  return (
    <div aria-hidden="true" className={`absolute w-[150px] rounded-[20px] bg-white/90 p-2.5 shadow-[0_16px_30px_#8a1f4433] ${className}`}>
      <AuraAvatar id={id} masked={initials} size="hero" className="h-[74px] text-[30px]" />
      <p className="mt-2 truncate text-[12.5px] font-semibold text-ink">{name}</p>
      <p className="truncate text-[10.5px] text-subtle">{meta}</p>
    </div>
  );
}

export default function Welcome() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-paper">
      <div className="aura aura-1 relative mx-3.5 mt-4 h-[300px] shrink-0 rounded-[34px]">
        <div className="relative z-10 h-full">
          <SampleCard initials="Z. Naqvi" id="welcome-a" name="Z. Naqvi, 26" meta="Islamabad · Lecturer" className="left-[22px] top-[30px] -rotate-[5deg]" />
          <SampleCard initials="H. Rizvi" id="welcome-b" name="H. Rizvi, 29" meta="Karachi · Engineer" className="right-5 top-[92px] rotate-[5deg]" />
          <span className="absolute bottom-[58px] left-[22px] flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-ink backdrop-blur-md">
            <ShieldCheck className="size-3.5 text-success-strong" aria-hidden="true" />
            {t("CNIC-verified")}
          </span>
          <span className="absolute bottom-5 left-[60px] flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink/90 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md">
            <Lock className="size-3.5" aria-hidden="true" />
            {t("Private by default")}
          </span>
          <span className="absolute bottom-[30px] right-[18px] flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/80 px-2.5 py-1.5 text-[11px] font-medium text-ink backdrop-blur-md">
            <Users className="size-3.5 text-rose-strong" aria-hidden="true" />
            {t("Family-led")}
          </span>
        </div>
      </div>

      <div className="px-[22px] pt-6">
        <Headline emphasis={t("the trusted way.")}>{t("Find your match,")}<br /></Headline>
        <p className="mt-2.5 text-sm leading-normal text-subtle">
          {t("A safe and private matrimonial platform for Syed families in Pakistan.")}
        </p>
      </div>

      <div className="mt-auto px-[22px] pb-8 pt-5">
        <Link href="/signup" className={buttonVariants({ variant: "ink" })}>{t("Create Account")}</Link>
        <Link href="/login" className={`${buttonVariants({ variant: "white" })} mt-2.5`}>{t("I already have an account")}</Link>
        <div className="my-3 flex items-center gap-3 text-xs text-subtle before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">{t("or")}</div>
        <Button variant="white" type="button" disabled aria-disabled="true">
          <GoogleIcon />
          {t("Continue with Google")}
        </Button>
        <p className="mt-3.5 text-center text-[11.5px] leading-normal text-subtle">
          {t("By continuing, you agree to our")}{" "}
          <a className="font-medium text-body">{t("Terms of Use")}</a>
          {" "}{t("and")}{" "}
          <a className="font-medium text-body">{t("Privacy Policy")}</a>
        </p>
      </div>
    </div>
  );
}
