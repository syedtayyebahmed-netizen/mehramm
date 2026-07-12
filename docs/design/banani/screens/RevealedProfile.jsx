import BottomNav from '@components/BottomNav';
import UserAvatar from '@global/UserAvatar';

export const displayName = 'Revealed Profile - After Mutual Acceptance';
export const screenSize = 'mobile';

export default function RevealedProfile() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-3" style={{ background: '#0F3D3A' }}>
        <button className="flex items-center justify-center" style={{ width: '44px', height: '44px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#FAF6EC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span className="text-primary-foreground font-headings" style={{ fontWeight: 600, fontSize: '16px' }}>{t('Contact Details')}</span>
        <div style={{ width: '44px' }}></div>
      </div>

      {/* Profile hero */}
      <div className="flex flex-col items-center py-6" style={{ background: '#0F3D3A' }}>
        <UserAvatar gender="female" ageGroup="25-35" heritage="South Asian" index={2} className="mb-3" style={{ width: '88px', height: '88px', borderRadius: '50%', border: '3px solid rgba(184,146,90,0.6)' }} />
        <div className="flex items-center gap-2 mb-1">
          <span className="text-primary-foreground font-headings" style={{ fontSize: '22px', fontWeight: 700 }}>Syeda Amna Naqvi</span>
        </div>
        <span className="text-primary-foreground font-body opacity-75 mb-3" style={{ fontSize: '14px' }}>26 yrs · Lahore</span>
        {/* Accepted status */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(45,122,79,0.25)', border: '1px solid rgba(168,213,188,0.4)' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke="#A8D5BC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-body" style={{ fontSize: '12px', fontWeight: 600, color: '#A8D5BC' }}>{t('Both sides accepted · 3 Jan 2025')}</span>
        </div>
      </div>

      {/* Curved divider */}
      <div style={{ background: '#0F3D3A', height: '20px', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '20px', background: '#FAF6EC', borderRadius: '20px 20px 0 0' }}></div>
      </div>

      <div className="flex-1 px-5 pb-6" style={{ background: '#FAF6EC' }}>
        {/* Calm status note */}
        <div className="rounded-xl px-4 py-3 mb-5 flex items-start gap-3" style={{ background: '#E8F5EE', border: '1px solid #A8D5BC' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <path d="M5 13l4 4L19 7" stroke="#2D7A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p className="text-success font-body" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {t('Both sides have accepted. Contact details are now available.')}
          </p>
        </div>

        {/* Contact details */}
        <div className="rounded-xl mb-4 overflow-hidden" style={{ border: '1px solid #E5DFD0' }}>
          {/* Phone */}
          <div className="px-4 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid #E5DFD0', background: '#FFFFFF' }}>
            <div className="flex items-center gap-3">
              <div className="bg-secondary rounded-lg flex items-center justify-center" style={{ width: '36px', height: '36px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18C0 1.1.9 0 1.92 0h3a2 2 0 012 1.72c.13.97.37 1.92.72 2.83a2 2 0 01-.45 2.11L5.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.91.35 1.86.59 2.83.72A2 2 0 0122 16.92z" fill="#0F3D3A" opacity="0.6"/>
                </svg>
              </div>
              <div>
                <p className="text-muted-foreground font-body" style={{ fontSize: '11px' }}>{t('Phone number')}</p>
                <p className="text-foreground font-body" style={{ fontSize: '15px', fontWeight: 600 }}>+92 321 456 7890</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a className="bg-primary rounded-lg flex items-center justify-center" style={{ width: '38px', height: '38px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18C0 1.1.9 0 1.92 0h3a2 2 0 012 1.72c.13.97.37 1.92.72 2.83a2 2 0 01-.45 2.11L5.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.91.35 1.86.59 2.83.72A2 2 0 0122 16.92z" fill="#FAF6EC" opacity="0.8"/>
                </svg>
              </a>
              <button className="bg-muted rounded-lg flex items-center justify-center" style={{ width: '38px', height: '38px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="9" y="9" width="13" height="13" rx="2" stroke="#6B665C" strokeWidth="1.5"/>
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="#6B665C" strokeWidth="1.5"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Email */}
          <div className="px-4 py-4 flex items-center justify-between" style={{ background: '#FFFFFF' }}>
            <div className="flex items-center gap-3">
              <div className="bg-secondary rounded-lg flex items-center justify-center" style={{ width: '36px', height: '36px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="#0F3D3A" strokeWidth="1.5" opacity="0.6"/>
                  <polyline points="22,6 12,13 2,6" stroke="#0F3D3A" strokeWidth="1.5" opacity="0.6"/>
                </svg>
              </div>
              <div>
                <p className="text-muted-foreground font-body" style={{ fontSize: '11px' }}>{t('Email address')}</p>
                <p className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 600 }}>amna.naqvi@email.com</p>
              </div>
            </div>
            <div className="flex gap-2">
              <a className="bg-primary rounded-lg flex items-center justify-center" style={{ width: '38px', height: '38px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" fill="none" stroke="#FAF6EC" strokeWidth="1.5" opacity="0.8"/>
                  <polyline points="22,6 12,13 2,6" stroke="#FAF6EC" strokeWidth="1.5" opacity="0.8"/>
                </svg>
              </a>
              <button className="bg-muted rounded-lg flex items-center justify-center" style={{ width: '38px', height: '38px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="9" y="9" width="13" height="13" rx="2" stroke="#6B665C" strokeWidth="1.5"/>
                  <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="#6B665C" strokeWidth="1.5"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Guardian info */}
        <div className="rounded-xl p-4 mb-5" style={{ background: '#FEF3E2', border: '1px solid #F0D5A8' }}>
          <div className="flex items-center gap-2 mb-2">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#C17D2B" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="9" cy="7" r="4" stroke="#C17D2B" strokeWidth="1.5"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#C17D2B" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="font-body" style={{ fontSize: '13px', fontWeight: 600, color: '#C17D2B' }}>{t('Guardian contact')}</span>
          </div>
          <p className="font-body" style={{ fontSize: '13px', color: '#6B665C', lineHeight: '1.5' }}>
            <span style={{ fontWeight: 600, color: '#1C1A17' }}>Syed Khalid Naqvi</span> · {t('Father')} · +92 300 111 2233
          </p>
        </div>

        {/* Safety note */}
        <div className="rounded-xl px-4 py-3 mb-6 flex items-start gap-2" style={{ background: '#F5F1E8', border: '1px solid #E5DFD0' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#6B665C" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#6B665C" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-muted-foreground font-body" style={{ fontSize: '12px', lineHeight: '1.6' }}>
            {t('Both families can now speak outside Mehramm. Please continue with care and confirm important details yourself.')}
          </p>
        </div>

        <button className="w-full rounded-xl flex items-center justify-center font-body" style={{ height: '52px', fontWeight: 600, fontSize: '15px', border: '1.5px solid #0F3D3A', color: '#0F3D3A', background: 'transparent' }}>
          {t('Done')}
        </button>

        <div style={{ height: '16px' }}></div>
      </div>

      <BottomNav active="search" />
    </div>
  );
}
