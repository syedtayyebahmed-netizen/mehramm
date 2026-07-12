export const displayName = 'Profile Creation Step 1 - Basic Details';
export const screenSize = 'mobile';

export default function ProfileStep1() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-12 pb-3">
        <button className="flex items-center justify-center" style={{ width: '44px', height: '44px', marginLeft: '-8px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#1C1A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span className="text-muted-foreground font-body" style={{ fontSize: '13px', fontWeight: 500 }}>{t('Draft saved')}</span>
        <div style={{ width: '44px' }}></div>
      </div>

      {/* Progress */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Step 1 of 4')}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: '12px' }}>{t('Basic Details')}</span>
        </div>
        <div className="flex gap-1.5">
          {[1,2,3,4].map(s => (
            <div key={s} className="flex-1 rounded-full" style={{ height: '4px', background: s === 1 ? '#0F3D3A' : '#E5DFD0' }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10">
        <h2 className="font-headings text-foreground mb-6" style={{ fontSize: '22px', fontWeight: 700 }}>{t('Basic Details')}</h2>

        {/* Full Name */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Full name')} <span className="text-error">*</span></label>
          </div>
          <div className="bg-input rounded-lg px-4 flex items-center" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Syed Ahmed Zaidi')}</span>
          </div>
        </div>

        {/* Date of birth */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Date of birth')} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('15 March 1995')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="#6B665C" strokeWidth="1.5"/>
              <path d="M3 9h18M8 2v4M16 2v4" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* Gender */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Gender')} <span className="text-error">*</span></label>
          <div className="flex gap-3">
            {[t('Male'), t('Female')].map((g, i) => (
              <button key={i} className="flex-1 rounded-lg flex items-center justify-center font-body" style={{ height: '52px', border: i === 0 ? '2px solid #0F3D3A' : '1.5px solid #E5DFD0', background: i === 0 ? '#F0F5F5' : '#F5F1E8', fontWeight: i === 0 ? 600 : 400, color: i === 0 ? '#0F3D3A' : '#6B665C', fontSize: '15px' }}>
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Marital Status */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Marital status')} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Never married')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* City */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('City')} <span className="text-error">*</span></label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Karachi')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Guardian relationship — shown for guardian-managed */}
        <div className="mb-6 rounded-lg p-4" style={{ background: '#F5F1E8', border: '1px solid #E5DFD0' }}>
          <div className="flex items-center gap-2 mb-3">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#B8925A" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="9" cy="7" r="4" stroke="#B8925A" strokeWidth="1.5"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#B8925A" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="text-accent font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Guardian-managed profile')}</span>
          </div>
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Your relationship to this person')} <span className="text-error">*</span></label>
          <div className="bg-surface rounded-lg px-4 flex items-center justify-between" style={{ height: '48px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-foreground text-base">{t('Parent')}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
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
