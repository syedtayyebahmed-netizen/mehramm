import BottomNav from '@components/BottomNav';

export const displayName = 'Shortlist';
export const screenSize = 'mobile';

const shortlistItems = [
  {
    maskedName: 'S. Rizvi',
    age: 29,
    city: 'Islamabad',
    sect: 'Shia',
    subLineage: 'Rizvi',
    profession: 'Civil Engineer',
    requestStatus: 'accepted', // accepted | pending | none
    isGuardianManaged: true,
  },
  {
    maskedName: 'S. Naqvi',
    age: 26,
    city: 'Lahore',
    sect: 'Shia',
    subLineage: 'Naqvi',
    profession: 'Doctor',
    requestStatus: 'pending',
    isGuardianManaged: false,
  },
  {
    maskedName: 'S. Kazmi',
    age: 31,
    city: 'Karachi',
    sect: 'Shia',
    subLineage: 'Kazmi',
    profession: 'Pharmacist',
    requestStatus: 'none',
    isGuardianManaged: false,
  },
];

const statusConfig = {
  accepted: { label: 'Accepted', bg: '#E8F5EE', border: '#A8D5BC', color: '#2D7A4F' },
  pending: { label: 'Request sent', bg: '#FEF3E2', border: '#F0D5A8', color: '#C17D2B' },
  none: null,
};

export default function Shortlist() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-4 bg-background">
        <h1 className="font-headings text-foreground" style={{ fontSize: '24px', fontWeight: 700 }}>{t('Shortlist')}</h1>
        <p className="text-muted-foreground font-body mt-1" style={{ fontSize: '14px' }}>
          {shortlistItems.length} {t('profiles saved')}
        </p>
      </div>

      {/* List */}
      <div className="flex-1 px-5 flex flex-col gap-3 pb-6">
        {shortlistItems.map((item, idx) => {
          const status = statusConfig[item.requestStatus];
          return (
            <div key={idx} className="bg-surface rounded-xl p-4" style={{ border: '1px solid #E5DFD0', boxShadow: '0 2px 8px rgba(15,61,58,0.04)' }}>
              <div className="flex gap-4">
                {/* Privacy photo */}
                <div className="rounded-xl flex items-center justify-center" style={{ width: '68px', height: '80px', flexShrink: 0, background: 'linear-gradient(135deg, #E8F0EF, #C5D9D7)' }}>
                  <div className="bg-primary rounded-full flex items-center justify-center" style={{ width: '32px', height: '32px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC" opacity="0.9"/>
                      <rect x="9" y="12" width="6" height="5" rx="1" fill="#0F3D3A"/>
                      <path d="M10 12V10.5a2 2 0 014 0V12" stroke="#0F3D3A" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-foreground font-body" style={{ fontSize: '16px', fontWeight: 700 }}>{item.maskedName}</span>
                        <div className="rounded-full flex items-center" style={{ background: '#E8F5EE', border: '1px solid #A8D5BC', padding: '2px 5px', gap: '3px' }}>
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" stroke="#2D7A4F" strokeWidth="1.5" fill="rgba(45,122,79,0.12)"/>
                            <path d="M9 12l2 2 4-4" stroke="#2D7A4F" strokeWidth="1.8" strokeLinecap="round"/>
                          </svg>
                          <span className="font-body" style={{ fontSize: '9px', fontWeight: 600, color: '#2D7A4F' }}>Verified</span>
                        </div>
                      </div>
                      <span className="text-muted-foreground font-body" style={{ fontSize: '13px' }}>{item.age} yrs · {item.city}</span>
                    </div>
                    {/* Remove button */}
                    <button className="flex items-center justify-center" style={{ width: '36px', height: '36px', flexShrink: 0 }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" stroke="#0F3D3A" strokeWidth="1.5" fill="rgba(15,61,58,0.1)"/>
                      </svg>
                    </button>
                  </div>
                  <span className="text-muted-foreground font-body" style={{ fontSize: '12px', marginTop: '4px', display: 'block' }}>{item.profession} · {item.sect}</span>

                  {/* Guardian */}
                  {item.isGuardianManaged && (
                    <div className="flex items-center gap-1 mt-1.5">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#B8925A" strokeWidth="1.5" strokeLinecap="round"/>
                        <circle cx="9" cy="7" r="4" stroke="#B8925A" strokeWidth="1.5"/>
                        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#B8925A" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      <span className="text-accent font-body" style={{ fontSize: '11px', fontWeight: 500 }}>{t('Guardian-managed')}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom row: status + actions */}
              <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: '1px solid #EDE8DC' }}>
                {status ? (
                  <div className="flex items-center gap-1.5 rounded-full px-3 py-1" style={{ background: status.bg, border: `1px solid ${status.border}` }}>
                    <div className="rounded-full" style={{ width: '6px', height: '6px', background: status.color }}></div>
                    <span className="font-body" style={{ fontSize: '12px', fontWeight: 500, color: status.color }}>{status.label}</span>
                  </div>
                ) : (
                  <div></div>
                )}
                <div className="flex gap-2">
                  <a className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 600, minHeight: '36px', display: 'flex', alignItems: 'center' }}>
                    {t('View')}
                  </a>
                </div>
              </div>
            </div>
          );
        })}

        {/* Empty state (hidden in this view but good to reference) */}
        <div style={{ height: '8px' }}></div>
      </div>

      <BottomNav active="shortlist" />
    </div>
  );
}
