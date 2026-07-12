export const displayName = 'Onboarding 3 - Privacy Protected';
export const screenSize = 'mobile';

export default function Onboarding3() {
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
        <button className="text-muted-foreground text-sm font-body" style={{ fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
          {t('Skip')}
        </button>
      </div>

      {/* Illustration */}
      <div className="flex justify-center items-center px-8" style={{ height: '300px' }}>
        <div className="relative flex items-center justify-center" style={{ width: '280px', height: '280px' }}>
          <div className="rounded-full absolute" style={{ width: '260px', height: '260px', background: 'rgba(15,61,58,0.06)' }}></div>

          <div className="relative z-10 flex flex-col items-center gap-4">
            {/* Profile card with lock */}
            <div className="rounded-lg bg-surface flex flex-col overflow-hidden" style={{ width: '180px', border: '1.5px solid #E5DFD0', boxShadow: '0 4px 16px rgba(15,61,58,0.08)' }}>
              {/* Blurred photo area */}
              <div className="flex items-center justify-center bg-muted relative" style={{ height: '88px' }}>
                {/* Privacy graphic */}
                <div className="rounded-full bg-primary flex items-center justify-center" style={{ width: '52px', height: '52px' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC" opacity="0.9"/>
                    <rect x="8" y="11" width="8" height="6" rx="1" fill="#0F3D3A"/>
                    <path d="M10 11V9a2 2 0 014 0v2" stroke="#0F3D3A" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="absolute top-2 right-2 bg-accent rounded-full flex items-center justify-center" style={{ width: '20px', height: '20px' }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="11" width="18" height="11" rx="2" fill="#FAF6EC"/>
                    <path d="M7 11V7a5 5 0 0110 0v4" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              {/* Hidden details */}
              <div className="p-3 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="bg-muted rounded-sm flex-1" style={{ height: '8px' }}></div>
                  <div className="bg-muted rounded-sm" style={{ width: '40%', height: '8px' }}></div>
                </div>
                {/* Hidden rows */}
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <div className="bg-muted rounded-full" style={{ width: '16px', height: '16px', opacity: 0.4 }}></div>
                    <div className="bg-muted rounded-sm flex-1" style={{ height: '6px', opacity: 0.5 + i * 0.15 }}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy note chip */}
            <div className="flex items-center gap-2 bg-surface rounded-xl px-3 py-2" style={{ border: '1.5px solid #E5DFD0' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#0F3D3A" strokeWidth="1.5"/>
                <path d="M12 8v4M12 16h.01" stroke="#0F3D3A" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span className="text-foreground font-body" style={{ fontSize: '12px', fontWeight: 500 }}>{t('Shared only after both sides accept')}</span>
            </div>
          </div>

          <div className="bg-accent rounded-full absolute" style={{ width: '9px', height: '9px', top: '44px', right: '50px', opacity: 0.5 }}></div>
          <div className="bg-primary rounded-full absolute" style={{ width: '6px', height: '6px', bottom: '60px', left: '42px', opacity: 0.2 }}></div>
        </div>
      </div>

      {/* Text content */}
      <div className="flex-1 flex flex-col px-8 pt-4">
        <h1 className="font-headings font-body text-foreground text-center mb-4" style={{ fontSize: '26px', fontWeight: 700, lineHeight: '1.25' }}>
          {t('Your private details stay protected')}
        </h1>
        <p className="text-muted-foreground text-center text-base leading-relaxed">
          {t('Your full name, photo, phone number, and email stay hidden until both sides agree.')}
        </p>
      </div>

      {/* Bottom navigation */}
      <div className="px-8 pb-12">
        <div className="flex justify-center gap-2 mb-8">
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="bg-primary rounded-full" style={{ width: '24px', height: '8px' }}></div>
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
