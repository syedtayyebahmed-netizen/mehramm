export const displayName = 'Profile Creation Step 4 - Match Preferences';
export const screenSize = 'mobile';

export default function ProfileStep4() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      <div className="flex items-center justify-between px-6 pt-12 pb-3">
        <button className="flex items-center justify-center" style={{ width: '44px', height: '44px', marginLeft: '-8px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#1C1A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span className="text-muted-foreground font-body" style={{ fontSize: '13px', fontWeight: 500 }}>{t('Draft saved')}</span>
        <div style={{ width: '44px' }}></div>
      </div>

      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Step 4 of 4')}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: '12px' }}>{t('Match Preferences')}</span>
        </div>
        <div className="flex gap-1.5">
          {[1,2,3,4].map(s => (
            <div key={s} className="flex-1 rounded-full" style={{ height: '4px', background: '#0F3D3A' }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10">
        <h2 className="font-headings text-foreground mb-2" style={{ fontSize: '22px', fontWeight: 700 }}>{t('Match Preferences')}</h2>

        {/* Helper note */}
        <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: '#F0F5F5', border: '1px solid #C5D9D7' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#0F3D3A" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#0F3D3A" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-primary font-body" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {t('These choices help us show better profiles. They are preferences, not strict rules.')}
          </p>
        </div>

        {/* Looking for */}
        <div className="mb-5">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Looking for')}</label>
          <div className="flex gap-3">
            {[t('Men'), t('Women')].map((g, i) => (
              <button key={i} className="flex-1 rounded-lg flex items-center justify-center font-body" style={{ height: '48px', border: i === 1 ? '2px solid #0F3D3A' : '1.5px solid #E5DFD0', background: i === 1 ? '#F0F5F5' : '#F5F1E8', fontWeight: i === 1 ? 600 : 400, color: i === 1 ? '#0F3D3A' : '#6B665C', fontSize: '15px' }}>
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Age range */}
        <div className="mb-5">
          <label className="text-foreground font-body mb-3 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Preferred age range')}</label>
          <div className="flex items-center gap-3">
            <div className="bg-input rounded-lg px-4 flex items-center justify-center flex-1" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
              <span className="text-foreground font-body" style={{ fontWeight: 500 }}>25</span>
            </div>
            <span className="text-muted-foreground font-body" style={{ fontSize: '14px' }}>{t('to')}</span>
            <div className="bg-input rounded-lg px-4 flex items-center justify-center flex-1" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
              <span className="text-foreground font-body" style={{ fontWeight: 500 }}>35</span>
            </div>
          </div>
        </div>

        {/* City preference */}
        <div className="mb-5">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Preferred cities')}</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {[t('Karachi'), t('Lahore')].map((city, i) => (
              <div key={i} className="flex items-center gap-1 rounded-full px-3 py-1.5 bg-secondary" style={{ border: '1.5px solid #0F3D3A' }}>
                <span className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 500 }}>{city}</span>
                <button style={{ width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="#0F3D3A" strokeWidth="2.5" strokeLinecap="round"/></svg>
                </button>
              </div>
            ))}
            <button className="rounded-full px-3 py-1.5 flex items-center gap-1" style={{ border: '1.5px dashed #E5DFD0', background: '#F5F1E8' }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#6B665C" strokeWidth="2" strokeLinecap="round"/></svg>
              <span className="text-muted-foreground font-body" style={{ fontSize: '13px' }}>{t('Add city')}</span>
            </button>
          </div>
        </div>

        {/* Sect preference */}
        <div className="mb-5">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Sect preference')}</label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Shia')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>

        {/* Sub-lineage preference */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <label className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Sub-lineage preference')}</label>
            <span className="text-muted-foreground font-body" style={{ fontSize: '11px', background: '#EDE8DC', borderRadius: '6px', padding: '2px 7px' }}>{t('Optional')}</span>
          </div>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-muted-foreground text-base">{t('No preference')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>

        {/* Education minimum */}
        <div className="mb-5">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Minimum education')}</label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Bachelor\'s degree')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>

        {/* Marital status preference */}
        <div className="mb-8">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Preferred marital status')}</label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Never married')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>

        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Submit for Review')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
