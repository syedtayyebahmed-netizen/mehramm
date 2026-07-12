export const displayName = 'Onboarding 2 - Real People Verified';
export const screenSize = 'mobile';

export default function Onboarding2() {
  return (
    <div className="font-body flex flex-col bg-ivory" style={{ minHeight: '844px', background: '#FAF6EC' }}>
      {/* Skip button */}
      <div className="flex justify-between items-center px-6 pt-12 pb-2">
        <button className="text-muted-foreground text-sm font-body flex items-center gap-1" style={{ fontWeight: 500, minHeight: '44px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {t('Back')}
        </button>
        <div></div>
        <button className="text-muted-foreground text-sm font-body" style={{ fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
          {t('Skip')}
        </button>
      </div>

      {/* Illustration area */}
      <div className="flex justify-center items-center px-8" style={{ height: '300px' }}>
        <div className="relative flex items-center justify-center" style={{ width: '280px', height: '280px' }}>
          {/* Background circle */}
          <div className="rounded-full absolute" style={{ width: '260px', height: '260px', background: 'rgba(15,61,58,0.06)' }}></div>

          {/* ID Card graphic */}
          <div className="relative z-10 flex flex-col items-center" style={{ gap: '16px' }}>
            {/* CNIC/ID card */}
            <div className="rounded-lg bg-surface flex flex-col" style={{ width: '200px', height: '128px', border: '1.5px solid #E5DFD0', boxShadow: '0 4px 16px rgba(15,61,58,0.1)', overflow: 'hidden' }}>
              {/* Card header bar */}
              <div className="bg-primary flex items-center px-3 gap-2" style={{ height: '28px' }}>
                <div className="rounded-full bg-accent" style={{ width: '8px', height: '8px' }}></div>
                <div className="rounded-full bg-primary-foreground" style={{ width: '60px', height: '4px', opacity: 0.4 }}></div>
              </div>
              {/* Card body */}
              <div className="flex flex-1 p-3 gap-3 items-center">
                {/* Photo placeholder */}
                <div className="rounded-md bg-muted flex items-center justify-center" style={{ width: '44px', height: '52px', flexShrink: 0 }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" fill="#6B665C" opacity="0.4"/>
                    <path d="M4 20c0-4 3.58-7 8-7s8 3 8 7" fill="#6B665C" opacity="0.3"/>
                  </svg>
                </div>
                {/* Text lines */}
                <div className="flex flex-col gap-2 flex-1">
                  <div className="bg-muted rounded-sm" style={{ width: '100%', height: '8px' }}></div>
                  <div className="bg-muted rounded-sm" style={{ width: '70%', height: '6px' }}></div>
                  <div className="bg-muted rounded-sm" style={{ width: '85%', height: '6px' }}></div>
                  <div className="bg-muted rounded-sm" style={{ width: '60%', height: '6px' }}></div>
                </div>
              </div>
            </div>

            {/* Verified checkmark badge */}
            <div className="flex items-center gap-2 bg-surface rounded-xl px-4 py-2" style={{ border: '1.5px solid #0F3D3A', boxShadow: '0 2px 8px rgba(15,61,58,0.1)' }}>
              <div className="bg-primary rounded-full flex items-center justify-center" style={{ width: '22px', height: '22px' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-primary text-sm font-body" style={{ fontWeight: 600 }}>{t('Identity Verified')}</span>
            </div>
          </div>

          {/* Floating elements */}
          <div className="bg-accent rounded-full absolute" style={{ width: '10px', height: '10px', top: '38px', left: '50px', opacity: 0.5 }}></div>
          <div className="bg-primary rounded-full absolute" style={{ width: '7px', height: '7px', bottom: '52px', right: '46px', opacity: 0.25 }}></div>
        </div>
      </div>

      {/* Text content */}
      <div className="flex-1 flex flex-col px-8 pt-4">
        <h1 className="font-headings font-body text-foreground text-center mb-4" style={{ fontSize: '26px', fontWeight: 700, lineHeight: '1.25' }}>
          {t('Real people, checked by our team')}
        </h1>
        <p className="text-muted-foreground text-center text-base leading-relaxed">
          {t('Every profile must complete an identity check before it can appear on Mehramm.')}
        </p>
      </div>

      {/* Bottom navigation */}
      <div className="px-8 pb-12">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="bg-primary rounded-full" style={{ width: '24px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
        </div>
        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Next')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
