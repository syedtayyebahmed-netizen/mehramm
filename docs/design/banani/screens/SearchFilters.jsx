import BottomNav from '@components/BottomNav';
import ProfileCard from '@components/ProfileCard';

export const displayName = 'Search and Filters';
export const screenSize = 'mobile';

export default function SearchFilters() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-4 bg-background">
        <h1 className="font-headings text-foreground mb-3" style={{ fontSize: '22px', fontWeight: 700 }}>{t('Search Profiles')}</h1>

        {/* Search bar */}
        <div className="bg-input rounded-xl px-4 flex items-center gap-3" style={{ height: '50px', border: '1.5px solid #E5DFD0' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#6B665C" strokeWidth="1.5"/>
            <path d="M21 21l-4.35-4.35" stroke="#6B665C" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-muted-foreground text-base flex-1">{t('Search by name, city, profession...')}</span>
          {/* Filter button */}
          <button className="bg-primary rounded-lg flex items-center justify-center gap-1.5 px-3" style={{ height: '36px' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M22 3H2l8 9.46V19l4 2V12.46L22 3z" stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-primary-foreground font-body" style={{ fontSize: '12px', fontWeight: 600 }}>{t('Filters')}</span>
          </button>
        </div>
      </div>

      {/* Applied filter chips */}
      <div className="px-5 pb-3 flex gap-2 flex-wrap">
        {[t('Women'), t('Age 24–35'), t('Karachi'), t('Shia')].map((chip, i) => (
          <div key={i} className="flex items-center gap-1 rounded-full px-3 py-1.5" style={{ background: '#E8F0EF', border: '1px solid #C5D9D7' }}>
            <span className="text-primary font-body" style={{ fontSize: '12px', fontWeight: 500 }}>{chip}</span>
            <button style={{ width: '14px', height: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="#0F3D3A" strokeWidth="2.5" strokeLinecap="round"/></svg>
            </button>
          </div>
        ))}
        <button className="text-muted-foreground font-body" style={{ fontSize: '12px', fontWeight: 500, minHeight: '32px', display: 'flex', alignItems: 'center' }}>
          {t('Clear all')}
        </button>
      </div>

      {/* Result count */}
      <div className="px-5 pb-3">
        <p className="text-muted-foreground font-body" style={{ fontSize: '13px' }}>
          <span className="text-foreground" style={{ fontWeight: 600 }}>24</span> {t('profiles found')}
        </p>
      </div>

      {/* Results list */}
      <div className="flex-1 px-5 flex flex-col gap-3">
        <ProfileCard maskedName="S. Zaidi" age={27} city="Karachi" sect="Shia" subLineage="Zaidi" education="Bachelor's Degree" profession="Accountant" isGuardianManaged={false} showShortlistActive={false} />
        <ProfileCard maskedName="S. Hussaini" age={30} city="Karachi" sect="Shia" subLineage="Hussaini" education="Master's Degree" profession="Teacher" isGuardianManaged={true} showShortlistActive={false} />
        <ProfileCard maskedName="S. Kazmi" age={25} city="Karachi" sect="Shia" subLineage="Kazmi" education="Bachelor's Degree" profession="Pharmacist" isGuardianManaged={false} showShortlistActive={true} />

        {/* Loading skeleton */}
        <div className="bg-surface rounded-xl p-4" style={{ border: '1px solid #E5DFD0' }}>
          <div className="flex gap-4">
            <div className="bg-muted rounded-xl" style={{ width: '72px', height: '84px', flexShrink: 0 }}></div>
            <div className="flex flex-col flex-1 gap-2 pt-1">
              <div className="bg-muted rounded-sm" style={{ width: '60%', height: '12px' }}></div>
              <div className="bg-muted rounded-sm" style={{ width: '45%', height: '10px' }}></div>
              <div className="flex gap-1 mt-1">
                <div className="bg-muted rounded-sm" style={{ width: '40px', height: '18px', borderRadius: '6px' }}></div>
                <div className="bg-muted rounded-sm" style={{ width: '50px', height: '18px', borderRadius: '6px' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: '16px' }}></div>
      </div>

      {/* Filter Bottom Sheet preview (attached) */}
      <div className="bg-surface rounded-t-2xl px-5 pt-4 pb-2" style={{ border: '1px solid #E5DFD0', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)' }}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-foreground font-headings" style={{ fontSize: '17px', fontWeight: 700 }}>{t('Filters')}</span>
          <button className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>{t('Reset')}</button>
        </div>
        <div className="flex gap-3 mb-4">
          {[t('Women'), t('Men')].map((g, i) => (
            <button key={i} className="flex-1 rounded-lg flex items-center justify-center font-body" style={{ height: '44px', border: i === 0 ? '2px solid #0F3D3A' : '1.5px solid #E5DFD0', background: i === 0 ? '#F0F5F5' : '#F5F1E8', fontWeight: i === 0 ? 600 : 400, color: i === 0 ? '#0F3D3A' : '#6B665C', fontSize: '14px' }}>
              {g}
            </button>
          ))}
        </div>
        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '50px', fontWeight: 600, fontSize: '15px' }}>
          {t('Apply Filters')}
        </button>
      </div>

      <BottomNav active="search" />
    </div>
  );
}
