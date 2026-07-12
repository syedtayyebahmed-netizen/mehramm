export const displayName = 'Profile Creation Step 2 - Identity Check (CNIC)';
export const screenSize = 'mobile';

export default function ProfileStep2() {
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
          <span className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Step 2 of 4')}</span>
          <span className="text-muted-foreground font-body" style={{ fontSize: '12px' }}>{t('Identity Check')}</span>
        </div>
        <div className="flex gap-1.5">
          {[1,2,3,4].map(s => (
            <div key={s} className="flex-1 rounded-full" style={{ height: '4px', background: s <= 2 ? '#0F3D3A' : '#E5DFD0' }}></div>
          ))}
        </div>
      </div>

      <div className="flex flex-col px-6 pb-10">
        <h2 className="font-headings text-foreground mb-2" style={{ fontSize: '22px', fontWeight: 700 }}>{t('Identity Check')}</h2>
        <p className="text-muted-foreground mb-6 text-base leading-relaxed">
          {t('Upload clear photos of both sides of your CNIC.')}
        </p>

        {/* Privacy note */}
        <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: '#F0F5F5', border: '1px solid #C5D9D7' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#0F3D3A" opacity="0.7"/>
          </svg>
          <div>
            <p className="text-primary font-body" style={{ fontSize: '13px', lineHeight: '1.5', fontWeight: 500 }}>
              {t('We use your CNIC only to check your identity. It is never shown to other members.')}
            </p>
            <p className="text-muted-foreground font-body mt-1" style={{ fontSize: '12px', lineHeight: '1.5' }}>
              {t('CNIC confirms identity. It does not confirm sect or family lineage.')}
            </p>
          </div>
        </div>

        {/* CNIC Front — uploaded */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('CNIC – Front side')} <span className="text-error">*</span></label>
            <span className="font-body" style={{ fontSize: '11px', color: '#2D7A4F', fontWeight: 500, background: '#E8F5EE', borderRadius: '8px', padding: '2px 8px' }}>{t('Uploaded')}</span>
          </div>
          {/* Preview card */}
          <div className="rounded-xl overflow-hidden relative" style={{ height: '130px', border: '2px solid #2D7A4F' }}>
            <div className="w-full h-full bg-muted flex flex-col" style={{ background: 'linear-gradient(135deg, #E5DFD0 0%, #D5CCB8 100%)' }}>
              {/* Simulated CNIC card appearance */}
              <div className="flex-1 flex items-center justify-center">
                <div className="flex items-center gap-3 px-4">
                  <div className="rounded-md bg-background flex items-center justify-center" style={{ width: '44px', height: '52px' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="8" r="4" fill="#6B665C" opacity="0.4"/>
                      <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" fill="#6B665C" opacity="0.3"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1">
                    <div className="bg-background rounded-sm opacity-60" style={{ height: '7px', width: '80%' }}></div>
                    <div className="bg-background rounded-sm opacity-50" style={{ height: '6px', width: '60%' }}></div>
                    <div className="bg-background rounded-sm opacity-40" style={{ height: '6px', width: '70%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Actions overlay */}
            <div className="absolute bottom-0 left-0 right-0 flex" style={{ background: 'rgba(0,0,0,0.45)', padding: '6px 12px', gap: '16px' }}>
              <button className="text-primary-foreground font-body" style={{ fontSize: '12px', fontWeight: 500 }}>{t('Retake')}</button>
              <button className="text-primary-foreground font-body" style={{ fontSize: '12px', fontWeight: 500, color: '#F5A0A0' }}>{t('Remove')}</button>
            </div>
          </div>
        </div>

        {/* CNIC Back — not uploaded */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('CNIC – Back side')} <span className="text-error">*</span></label>
            <span className="font-body text-muted-foreground" style={{ fontSize: '11px' }}>{t('Required')}</span>
          </div>
          <div className="rounded-xl flex flex-col items-center justify-center gap-3" style={{ height: '130px', border: '2px dashed #E5DFD0', background: '#F5F1E8' }}>
            <div className="bg-muted rounded-xl flex items-center justify-center" style={{ width: '40px', height: '40px' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex gap-4">
              <button className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Take Photo')}</button>
              <div className="bg-border" style={{ width: '1px', height: '18px', alignSelf: 'center' }}></div>
              <button className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Choose from Gallery')}</button>
            </div>
          </div>
        </div>

        {/* Consent checkbox */}
        <div className="flex items-start gap-3 mb-7">
          <div className="rounded-sm flex items-center justify-center mt-0.5" style={{ width: '20px', height: '20px', border: '1.5px solid #E5DFD0', background: '#F5F1E8', flexShrink: 0 }}></div>
          <p className="text-foreground font-body" style={{ fontSize: '13px', lineHeight: '1.6' }}>
            {t('I allow Mehramm to use my CNIC only for identity verification. I understand it will not be shared with other members.')}
          </p>
        </div>

        {/* Disabled continue — both not done */}
        <button className="w-full rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px', background: '#E5DFD0', color: '#6B665C' }} disabled>
          {t('Save and Continue')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <p className="text-muted-foreground text-center mt-2 font-body" style={{ fontSize: '12px' }}>
          {t('Upload both CNIC photos and check the box to continue.')}
        </p>
      </div>
    </div>
  );
}
