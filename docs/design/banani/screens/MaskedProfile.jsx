import BottomNav from '@components/BottomNav';
import VerifiedBadge from '@components/VerifiedBadge';

export const displayName = 'Masked Profile - Before Acceptance';
export const screenSize = 'mobile';

export default function MaskedProfile() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-3" style={{ background: '#0F3D3A' }}>
        <button className="flex items-center justify-center" style={{ width: '44px', height: '44px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#FAF6EC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span className="text-primary-foreground font-headings" style={{ fontWeight: 600, fontSize: '16px' }}>{t('Profile')}</span>
        <div className="flex gap-2">
          <button className="flex items-center justify-center" style={{ width: '44px', height: '44px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" stroke="#FAF6EC" strokeWidth="1.5"/>
            </svg>
          </button>
          <button className="flex items-center justify-center" style={{ width: '44px', height: '44px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="1" fill="#FAF6EC"/><circle cx="19" cy="12" r="1" fill="#FAF6EC"/><circle cx="5" cy="12" r="1" fill="#FAF6EC"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Profile hero — privacy state */}
      <div className="flex flex-col items-center py-8" style={{ background: '#0F3D3A' }}>
        {/* Privacy graphic */}
        <div className="rounded-full flex items-center justify-center mb-4" style={{ width: '96px', height: '96px', background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)' }}>
          <div className="rounded-full bg-primary flex items-center justify-center" style={{ width: '72px', height: '72px', background: 'rgba(15,61,58,0.6)', border: '1.5px solid rgba(255,255,255,0.2)' }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC" opacity="0.15" stroke="#FAF6EC" strokeWidth="1.5"/>
              <rect x="8" y="11" width="8" height="7" rx="1.5" fill="#FAF6EC" opacity="0.7"/>
              <path d="M10 11V9a2 2 0 014 0v2" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-primary-foreground font-headings" style={{ fontSize: '22px', fontWeight: 700 }}>S. Naqvi</span>
          <div className="flex items-center rounded-full gap-1 px-2 py-1" style={{ background: 'rgba(45,122,79,0.3)', border: '1px solid rgba(168,213,188,0.4)' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" stroke="#A8D5BC" strokeWidth="1.5" fill="rgba(168,213,188,0.2)"/>
              <path d="M9 12l2 2 4-4" stroke="#A8D5BC" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <span className="font-body" style={{ fontSize: '10px', fontWeight: 600, color: '#A8D5BC' }}>Verified</span>
          </div>
        </div>
        <span className="text-primary-foreground font-body opacity-75" style={{ fontSize: '14px' }}>26 yrs · Lahore</span>
      </div>

      {/* Curved divider */}
      <div style={{ background: '#0F3D3A', height: '20px', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '20px', background: '#FAF6EC', borderRadius: '20px 20px 0 0' }}></div>
      </div>

      <div className="flex-1 px-5 pb-6" style={{ background: '#FAF6EC' }}>
        {/* Privacy note */}
        <div className="rounded-xl px-4 py-3 mb-5 flex items-start gap-3" style={{ background: '#F0F5F5', border: '1px solid #C5D9D7' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#0F3D3A" opacity="0.2" stroke="#0F3D3A" strokeWidth="1.5"/>
          </svg>
          <p className="text-primary font-body" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {t('Full name, photo, phone number, and email are shared only after both sides accept.')}
          </p>
        </div>

        {/* Guardian label */}
        <div className="rounded-xl px-4 py-3 mb-5 flex items-center gap-2" style={{ background: '#FEF3E2', border: '1px solid #F0D5A8' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#C17D2B" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="9" cy="7" r="4" stroke="#C17D2B" strokeWidth="1.5"/>
            <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#C17D2B" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="font-body" style={{ fontSize: '13px', color: '#C17D2B', fontWeight: 500 }}>
            {t('This profile is managed by a parent or guardian.')}
          </span>
        </div>

        {/* Profile details */}
        {[
          { label: 'Sect', value: 'Shia' },
          { label: 'Sub-lineage (Zaat)', value: 'Naqvi', note: 'Shared by member' },
          { label: 'Education', value: "Master's Degree" },
          { label: 'Profession', value: 'Doctor' },
          { label: 'Marital Status', value: 'Never married' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between py-3" style={{ borderBottom: i < 4 ? '1px solid #E5DFD0' : 'none' }}>
            <span className="text-muted-foreground font-body" style={{ fontSize: '13px' }}>{item.label}</span>
            <div className="flex items-center gap-1">
              <span className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{item.value}</span>
              {item.note && <span className="font-body" style={{ fontSize: '10px', color: '#B8925A', background: '#FEF3E2', borderRadius: '4px', padding: '1px 5px' }}>{item.note}</span>}
            </div>
          </div>
        ))}

        {/* Family background */}
        <div className="rounded-xl p-4 mt-4 mb-6" style={{ background: '#F5F1E8', border: '1px solid #E5DFD0' }}>
          <p className="text-foreground font-body mb-2" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Family background')}</p>
          <p className="text-muted-foreground font-body" style={{ fontSize: '13px', lineHeight: '1.6' }}>
            {t('A Syed family from Lahore. Background in medicine and education. Looking for a suitable match for their daughter.')}
          </p>
        </div>

        {/* Actions */}
        <button className="w-full bg-primary text-primary-foreground rounded-xl flex items-center justify-center font-body mb-3" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Send Contact Request')}
        </button>
        <div className="flex gap-3">
          <button className="flex-1 rounded-xl flex items-center justify-center gap-2 font-body" style={{ height: '48px', border: '1.5px solid #E5DFD0', background: '#F5F1E8', color: '#6B665C', fontSize: '14px', fontWeight: 500 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#6B665C" strokeWidth="1.5"/><path d="M12 9v4M12 17h.01" stroke="#6B665C" strokeWidth="2" strokeLinecap="round"/></svg>
            {t('Report')}
          </button>
          <button className="flex-1 rounded-xl flex items-center justify-center gap-2 font-body" style={{ height: '48px', border: '1.5px solid #E5DFD0', background: '#F5F1E8', color: '#6B665C', fontSize: '14px', fontWeight: 500 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#6B665C" strokeWidth="1.5"/><path d="M4.93 4.93l14.14 14.14" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round"/></svg>
            {t('Block')}
          </button>
        </div>

        <div style={{ height: '16px' }}></div>
      </div>

      <BottomNav active="search" />
    </div>
  );
}
