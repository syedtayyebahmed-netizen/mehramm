export const displayName = 'Onboarding 1 - Trusted Place';
export const screenSize = 'mobile';

export default function Onboarding1() {
  return (
    <div className="font-body flex flex-col bg-ivory" style={{ minHeight: '844px', background: '#FAF6EC' }}>
      {/* Skip button */}
      <div className="flex justify-between items-center px-6 pt-12 pb-2">
        <div style={{ width: '48px' }}></div>
        <div></div>
        <button className="text-muted-foreground text-sm font-body" style={{ fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
          {t('Skip')}
        </button>
      </div>

      {/* Illustration area */}
      <div className="flex justify-center items-center px-8" style={{ height: '300px' }}>
        {/* Abstract family-focused illustration */}
        <div className="relative flex items-center justify-center" style={{ width: '280px', height: '280px' }}>
          {/* Background circle */}
          <div className="rounded-full absolute" style={{ width: '260px', height: '260px', background: 'rgba(15,61,58,0.06)' }}></div>
          {/* Inner ring */}
          <div className="rounded-full absolute" style={{ width: '200px', height: '200px', background: 'rgba(15,61,58,0.08)', border: '1.5px solid rgba(15,61,58,0.1)' }}></div>
          {/* Central home icon graphic */}
          <div className="flex flex-col items-center justify-center relative z-10">
            {/* House shape */}
            <div className="flex flex-col items-center">
              {/* Roof */}
              <div style={{ width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderBottom: '32px solid #0F3D3A', marginBottom: '-2px' }}></div>
              {/* Building */}
              <div className="bg-primary rounded-sm flex items-end justify-center pb-0" style={{ width: '72px', height: '52px', position: 'relative' }}>
                {/* Door */}
                <div className="bg-ivory rounded-sm absolute bottom-0" style={{ width: '20px', height: '28px', borderRadius: '10px 10px 0 0' }}></div>
                {/* Windows */}
                <div className="bg-accent rounded-sm absolute" style={{ width: '12px', height: '12px', top: '10px', left: '10px', opacity: 0.8 }}></div>
                <div className="bg-accent rounded-sm absolute" style={{ width: '12px', height: '12px', top: '10px', right: '10px', opacity: 0.8 }}></div>
              </div>
            </div>
            {/* Shield / verified mark below */}
            <div className="mt-4 bg-accent rounded-full flex items-center justify-center" style={{ width: '32px', height: '32px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC"/>
                <path d="M9 12l2 2 4-4" stroke="#0F3D3A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          {/* Floating dots for decorative effect */}
          <div className="bg-accent rounded-full absolute" style={{ width: '10px', height: '10px', top: '42px', right: '48px', opacity: 0.6 }}></div>
          <div className="bg-primary rounded-full absolute" style={{ width: '7px', height: '7px', bottom: '56px', left: '44px', opacity: 0.3 }}></div>
          <div className="bg-accent rounded-full absolute" style={{ width: '6px', height: '6px', bottom: '72px', right: '52px', opacity: 0.4 }}></div>
        </div>
      </div>

      {/* Text content */}
      <div className="flex-1 flex flex-col px-8 pt-4">
        <h1 className="font-headings font-body text-foreground text-center mb-4" style={{ fontSize: '26px', fontWeight: 700, lineHeight: '1.25' }}>
          {t('A trusted place for Syed families')}
        </h1>
        <p className="text-muted-foreground text-center text-base leading-relaxed">
          {t('Finding the right family can be difficult. Mehramm brings verified profiles together in one private place.')}
        </p>
      </div>

      {/* Bottom navigation */}
      <div className="px-8 pb-12">
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          <div className="bg-primary rounded-full" style={{ width: '24px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
          <div className="rounded-full bg-muted" style={{ width: '8px', height: '8px' }}></div>
        </div>
        {/* Next button */}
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
