export const displayName = 'Onboarding 4 - Parents Welcome';
export const screenSize = 'mobile';

export default function Onboarding4() {
  return (
    <div className="font-body flex flex-col bg-ivory" style={{ minHeight: '844px', background: '#FAF6EC' }}>
      {/* Skip/Back row */}
      <div className="flex justify-between items-center px-6 pt-12 pb-2">
        <button className="text-muted-foreground text-sm font-body flex items-center gap-1" style={{ fontWeight: 500, minHeight: '44px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {t('Back')}
        </button>
        <div></div>
        <div style={{ width: '48px' }}></div>
      </div>

      {/* Illustration */}
      <div className="flex justify-center items-center px-8" style={{ height: '300px' }}>
        <div className="relative flex items-center justify-center" style={{ width: '280px', height: '280px' }}>
          <div className="rounded-full absolute" style={{ width: '260px', height: '260px', background: 'rgba(15,61,58,0.06)' }}></div>

          <div className="relative z-10 flex flex-col items-center gap-4">
            {/* Two profile cards side by side */}
            <div className="flex gap-3 items-end">
              {/* Parent card */}
              <div className="rounded-xl bg-surface flex flex-col items-center p-3" style={{ width: '108px', border: '1.5px solid #E5DFD0', boxShadow: '0 4px 12px rgba(15,61,58,0.08)' }}>
                {/* Avatar */}
                <div className="rounded-full bg-primary flex items-center justify-center mb-2" style={{ width: '44px', height: '44px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" fill="#FAF6EC" opacity="0.8"/>
                    <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" fill="#FAF6EC" opacity="0.6"/>
                  </svg>
                </div>
                <div className="bg-muted rounded-sm mb-1" style={{ width: '64px', height: '7px' }}></div>
                <div className="bg-accent rounded-full px-2 py-0.5 flex items-center gap-1">
                  <span className="text-accent-foreground font-body" style={{ fontSize: '9px', fontWeight: 600 }}>{t('Guardian')}</span>
                </div>
              </div>

              {/* Child/family member card */}
              <div className="rounded-xl bg-surface flex flex-col items-center p-3" style={{ width: '108px', border: '2px solid #0F3D3A', boxShadow: '0 6px 16px rgba(15,61,58,0.12)' }}>
                <div className="rounded-full bg-secondary flex items-center justify-center mb-2" style={{ width: '44px', height: '44px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" fill="#0F3D3A" opacity="0.6"/>
                    <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" fill="#0F3D3A" opacity="0.4"/>
                  </svg>
                </div>
                <div className="bg-muted rounded-sm mb-1" style={{ width: '64px', height: '7px' }}></div>
                <div className="bg-primary rounded-full px-2 py-0.5 flex items-center gap-1">
                  <span className="text-primary-foreground font-body" style={{ fontSize: '9px', fontWeight: 600 }}>{t('Profile')}</span>
                </div>
              </div>
            </div>

            {/* Connection arrow */}
            <div className="flex items-center gap-2">
              <div className="bg-muted rounded-full" style={{ width: '28px', height: '2px' }}></div>
              <div className="bg-accent rounded-full flex items-center justify-center" style={{ width: '28px', height: '28px' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#FAF6EC" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="bg-muted rounded-full" style={{ width: '28px', height: '2px' }}></div>
            </div>
          </div>

          <div className="bg-accent rounded-full absolute" style={{ width: '9px', height: '9px', top: '46px', left: '52px', opacity: 0.4 }}></div>
          <div className="bg-primary rounded-full absolute" style={{ width: '6px', height: '6px', bottom: '58px', right: '44px', opacity: 0.2 }}></div>
        </div>
      </div>

      {/* Text content */}
      <div className="flex-1 flex flex-col px-8 pt-4">
        <h1 className="font-headings font-body text-foreground text-center mb-4" style={{ fontSize: '26px', fontWeight: 700, lineHeight: '1.25' }}>
          {t('Parents and guardians are welcome')}
        </h1>
        <p className="text-muted-foreground text-center text-base leading-relaxed">
          {t('You can create a profile for yourself or manage one for someone in your family.')}
        </p>
      </div>

      {/* Bottom navigation - final screen */}
      <div className="px-8 pb-12">
        <div className="flex justify-center gap-2 mb-8">
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="bg-primary rounded-full" style={{ width: '24px', height: '8px' }}></div>
        </div>

        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body mb-3" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Get Started')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
