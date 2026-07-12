import BottomNav from '@components/BottomNav';
import ProfileCard from '@components/ProfileCard';

export const displayName = 'Home Dashboard';
export const screenSize = 'mobile';

export default function HomeDashboard() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4" style={{ background: '#0F3D3A' }}>
        <img
          src="https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F3476052c-c717-40eb-b670-bc35bc79383b?alt=media&token=6ba88e9c-34ee-4c56-b0ed-712f7134a925"
          alt="Mehramm"
          style={{ width: '38px', height: '38px', objectFit: 'contain' }}
        />
        <div className="flex items-center gap-3">
          {/* Notification bell */}
          <button className="relative flex items-center justify-center" style={{ width: '44px', height: '44px' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <div className="absolute rounded-full bg-error border-2" style={{ width: '10px', height: '10px', top: '8px', right: '8px', borderColor: '#0F3D3A' }}></div>
          </button>
          {/* Avatar */}
          <div className="rounded-full bg-accent flex items-center justify-center" style={{ width: '38px', height: '38px' }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" fill="#FAF6EC" opacity="0.8"/>
              <path d="M4 20c0-4 3.58-6 8-6s8 2 8 6" fill="#FAF6EC" opacity="0.6"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Greeting bar */}
      <div className="px-5 py-4" style={{ background: '#0F3D3A' }}>
        <div className="flex items-center gap-2">
          <div>
            <p className="text-primary-foreground font-headings" style={{ fontSize: '20px', fontWeight: 700 }}>
              {t('Assalam-o-Alaikum, Ahmed')}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <div className="flex items-center rounded-full gap-1" style={{ background: 'rgba(45,122,79,0.25)', border: '1px solid rgba(168,213,188,0.4)', paddingLeft: '8px', paddingRight: '8px', paddingTop: '3px', paddingBottom: '3px' }}>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" stroke="#A8D5BC" strokeWidth="1.5" fill="rgba(168,213,188,0.2)"/>
                  <path d="M9 12l2 2 4-4" stroke="#A8D5BC" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                <span className="font-body" style={{ fontSize: '11px', fontWeight: 600, color: '#A8D5BC' }}>{t('Identity Verified')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Curved divider */}
      <div style={{ background: '#0F3D3A', height: '20px', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '20px', background: '#FAF6EC', borderRadius: '20px 20px 0 0' }}></div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 px-5" style={{ background: '#FAF6EC' }}>
        {/* Contact request alert */}
        <div className="rounded-xl p-4 mb-5 flex items-center gap-3" style={{ background: '#F0F5F5', border: '1.5px solid #0F3D3A' }}>
          <div className="bg-primary rounded-xl flex items-center justify-center" style={{ width: '40px', height: '40px', flexShrink: 0 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('1 new contact request')}</p>
            <p className="text-muted-foreground font-body" style={{ fontSize: '12px' }}>{t('Review and respond')}</p>
          </div>
          <a className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            {t('View')}
          </a>
        </div>

        {/* Section: Recommended profiles */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-foreground font-headings" style={{ fontSize: '16px', fontWeight: 700 }}>{t('Recommended profiles')}</p>
          <a className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            {t('See all')}
          </a>
        </div>

        {/* Profile cards */}
        <div className="flex flex-col gap-3 mb-5">
          <ProfileCard
            maskedName="S. Naqvi"
            age={26}
            city="Lahore"
            sect="Shia"
            subLineage="Naqvi"
            education="Master's Degree"
            profession="Doctor"
            isGuardianManaged={false}
            showShortlistActive={false}
          />
          <ProfileCard
            maskedName="S. Rizvi"
            age={29}
            city="Islamabad"
            sect="Shia"
            subLineage="Rizvi"
            education="Bachelor's Degree"
            profession="Civil Engineer"
            isGuardianManaged={true}
            showShortlistActive={true}
          />
        </div>

        {/* Section: Recent notifications */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-foreground font-headings" style={{ fontSize: '16px', fontWeight: 700 }}>{t('Recent updates')}</p>
          <a className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            {t('See all')}
          </a>
        </div>

        {/* Notification items */}
        <div className="flex flex-col gap-2 mb-6">
          {[
            { dot: true, text: 'Your contact request was accepted.', time: '2h ago', color: '#2D7A4F', bg: '#E8F5EE' },
            { dot: false, text: 'Your profile has been approved.', time: '1d ago', color: '#0F3D3A', bg: '#E8F0EF' },
          ].map((n, i) => (
            <div key={i} className="rounded-xl p-4 flex items-start gap-3" style={{ background: n.bg, border: '1px solid rgba(0,0,0,0.05)' }}>
              {n.dot && <div className="rounded-full mt-1" style={{ width: '8px', height: '8px', background: n.color, flexShrink: 0 }}></div>}
              {!n.dot && <div className="rounded-full mt-1" style={{ width: '8px', height: '8px', background: '#C5D9D7', flexShrink: 0 }}></div>}
              <div className="flex-1">
                <p className="text-foreground font-body" style={{ fontSize: '13px', fontWeight: n.dot ? 600 : 400, lineHeight: '1.5' }}>{n.text}</p>
                <p className="text-muted-foreground font-body" style={{ fontSize: '11px', marginTop: '2px' }}>{n.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Shortlist preview */}
        <div className="flex items-center justify-between mb-3">
          <p className="text-foreground font-headings" style={{ fontSize: '16px', fontWeight: 700 }}>{t('Your shortlist')}</p>
          <a className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            {t('View all')}
          </a>
        </div>
        <div className="rounded-xl p-4 flex items-center gap-3 mb-2" style={{ background: '#F5F1E8', border: '1px solid #E5DFD0' }}>
          <div className="bg-primary rounded-lg flex items-center justify-center" style={{ width: '36px', height: '36px', flexShrink: 0 }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
              <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" fill="#FAF6EC" opacity="0.6" stroke="#FAF6EC" strokeWidth="1"/>
            </svg>
          </div>
          <p className="text-foreground font-body flex-1" style={{ fontSize: '14px', fontWeight: 500 }}>
            {t('2 profiles saved')}
          </p>
          <a className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            {t('View')}
          </a>
        </div>

        {/* Bottom padding */}
        <div style={{ height: '24px' }}></div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="home" />
    </div>
  );
}
