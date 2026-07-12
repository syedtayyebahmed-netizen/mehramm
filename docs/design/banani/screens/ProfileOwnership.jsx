export const displayName = 'Profile Ownership Selection';
export const screenSize = 'mobile';

export default function ProfileOwnership() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="flex items-center px-6 pt-12 pb-2">
        <button className="flex items-center justify-center" style={{ width: '44px', height: '44px', marginLeft: '-8px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#1C1A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="flex flex-col flex-1 px-6 pb-10">
        {/* Step tag */}
        <div className="bg-secondary rounded-full px-3 py-1 self-start mb-5 flex items-center gap-1">
          <span className="text-primary font-body" style={{ fontSize: '12px', fontWeight: 600 }}>{t('Step 0 of 4')}</span>
        </div>

        <h1 className="font-headings text-foreground mb-2" style={{ fontSize: '26px', fontWeight: 700, lineHeight: '1.2' }}>
          {t('Who is this profile for?')}
        </h1>
        <p className="text-muted-foreground mb-8 text-base leading-relaxed">
          {t('Choose one option below. Both are equally supported.')}
        </p>

        {/* Card: For Myself — selected */}
        <div className="rounded-xl p-5 mb-4 flex gap-4 items-start" style={{ border: '2px solid #0F3D3A', background: '#F0F5F5' }}>
          <div className="bg-primary rounded-xl flex items-center justify-center" style={{ width: '52px', height: '52px', flexShrink: 0 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="#FAF6EC" strokeWidth="1.5"/>
              <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-primary font-body" style={{ fontSize: '17px', fontWeight: 700 }}>{t('For Myself')}</span>
              <div className="bg-primary rounded-full flex items-center justify-center" style={{ width: '22px', height: '22px', flexShrink: 0 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            <p className="text-muted-foreground font-body" style={{ fontSize: '14px', lineHeight: '1.5' }}>
              {t('I am creating and managing my own profile.')}
            </p>
          </div>
        </div>

        {/* Card: For a Family Member */}
        <div className="rounded-xl p-5 mb-8 flex gap-4 items-start" style={{ border: '1.5px solid #E5DFD0', background: '#FDFAF5' }}>
          <div className="bg-muted rounded-xl flex items-center justify-center" style={{ width: '52px', height: '52px', flexShrink: 0 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="9" cy="7" r="4" stroke="#6B665C" strokeWidth="1.5"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-foreground font-body" style={{ fontSize: '17px', fontWeight: 700 }}>{t('For a Family Member')}</span>
              <div className="rounded-full" style={{ width: '22px', height: '22px', border: '1.5px solid #E5DFD0', flexShrink: 0 }}></div>
            </div>
            <p className="text-muted-foreground font-body" style={{ fontSize: '14px', lineHeight: '1.5' }}>
              {t('I am a parent or guardian creating a profile for someone in my family.')}
            </p>
          </div>
        </div>

        {/* Info note */}
        <div className="rounded-lg px-4 py-3 mb-8 flex items-start gap-2" style={{ background: '#F5F1E8', border: '1px solid #E5DFD0' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#6B665C" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#6B665C" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-muted-foreground font-body" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {t('You can manage multiple profiles. Guardian-managed profiles are clearly marked for privacy.')}
          </p>
        </div>

        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Continue')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
