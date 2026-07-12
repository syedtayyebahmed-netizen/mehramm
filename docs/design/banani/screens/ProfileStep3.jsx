export const displayName = 'Profile Creation Step 3 - Family Background';
export const screenSize = 'mobile';

export default function ProfileStep3() {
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
          <span className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Step 3 of 4')}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: '12px' }}>{t('Family Background')}</span>
        </div>
        <div className="flex gap-1.5">
          {[1,2,3,4].map(s => (
            <div key={s} className="flex-1 rounded-full" style={{ height: '4px', background: s <= 3 ? '#0F3D3A' : '#E5DFD0' }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10">
        <h2 className="font-headings text-foreground mb-2" style={{ fontSize: '22px', fontWeight: 700 }}>{t('Family Background')}</h2>
        <p className="text-muted-foreground mb-6 text-base leading-relaxed">
          {t('This information helps families learn more about you.')}
        </p>

        {/* Lineage disclaimer */}
        <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: '#FEF3E2', border: '1px solid #F0D5A8' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#C17D2B" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#C17D2B" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="font-body" style={{ fontSize: '13px', lineHeight: '1.5', color: '#C17D2B' }}>
            {t('Mehramm does not officially verify lineage or family information.')}
          </p>
        </div>

        {/* Father's name */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t("Father's name")} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Syed Iftikhar Zaidi')}</span>
          </div>
        </div>

        {/* Sect */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Sect')} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Shia')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Sub-lineage */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <label className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Sub-lineage (Zaat)')}</label>
            <span className="text-muted-foreground font-body" style={{ fontSize: '11px', background: '#EDE8DC', borderRadius: '6px', padding: '2px 7px' }}>{t('Optional · Shared by member')}</span>
          </div>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Zaidi')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Education */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Education')} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Bachelor\'s degree')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Profession */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Profession')} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Software Engineer')}</span>
          </div>
        </div>

        {/* Family introduction */}
        <div className="mb-7">
          <div className="flex items-center gap-2 mb-2">
            <label className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Short family introduction')}</label>
            <span className="text-muted-foreground font-body" style={{ fontSize: '11px', background: '#EDE8DC', borderRadius: '6px', padding: '2px 7px' }}>{t('Optional')}</span>
          </div>
          <div className="bg-input rounded-xl px-4 py-3" style={{ minHeight: '96px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground font-body" style={{ fontSize: '15px', lineHeight: '1.6' }}>
              {t('We are a Syed family from Karachi. The family has a background in engineering and education.')}
            </span>
          </div>
          <p className="text-muted-foreground font-body mt-1 text-right" style={{ fontSize: '12px' }}>142 / 300</p>
        </div>

        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Save and Continue')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
