export const displayName = 'Verification Approved';
export const screenSize = 'mobile';

export default function VerificationApproved() {
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      <div className="flex items-center px-6 pt-12 pb-4">
        <div className="flex-1 flex justify-center">
          <img
            src="https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F3476052c-c717-40eb-b670-bc35bc79383b?alt=media&token=6ba88e9c-34ee-4c56-b0ed-712f7134a925"
            alt="Mehramm"
            style={{ width: '36px', height: '36px', objectFit: 'contain' }}
          />
        </div>
      </div>

      <div className="flex flex-col flex-1 px-6 pb-10">
        {/* Approved icon */}
        <div className="flex flex-col items-center pt-8 pb-10">
          <div className="relative mb-6">
            <div className="rounded-full flex items-center justify-center" style={{ width: '104px', height: '104px', background: '#E8F5EE', border: '3px solid #A8D5BC' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#2D7A4F" opacity="0.15"/>
                <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" stroke="#2D7A4F" strokeWidth="1.5"/>
                <path d="M8 12l3 3 5-5" stroke="#2D7A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="absolute bottom-0 right-0 rounded-full border-2 border-background" style={{ width: '28px', height: '28px', background: '#2D7A4F' }}>
              <div className="flex items-center justify-center w-full h-full">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 13l4 4L19 7" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <h1 className="font-headings text-foreground text-center mb-3" style={{ fontSize: '26px', fontWeight: 700 }}>
            {t('Profile approved')}
          </h1>
          <p className="text-muted-foreground text-center text-base leading-relaxed mb-2" style={{ maxWidth: '300px' }}>
            {t('Your profile is now approved. You can start viewing profiles and sending contact requests.')}
          </p>

          {/* Verified badge */}
          <div className="flex items-center gap-2 mt-4 px-4 py-2 rounded-full" style={{ background: '#E8F5EE', border: '1.5px solid #A8D5BC' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#2D7A4F" opacity="0.2"/>
              <path d="M9 12l2 2 4-4" stroke="#2D7A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="text-success font-body" style={{ fontSize: '13px', fontWeight: 600 }}>{t('Identity Verified')}</span>
          </div>
        </div>

        {/* What you can do now */}
        <div className="rounded-xl p-5 mb-8" style={{ background: '#F5F1E8', border: '1px solid #E5DFD0' }}>
          <p className="text-foreground font-body mb-4" style={{ fontSize: '14px', fontWeight: 600 }}>{t('You can now')}</p>
          {[
            { icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z', label: 'Browse approved profiles' },
            { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'Send contact requests' },
            { icon: 'M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z', label: 'Save profiles to your shortlist' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 mb-3 last:mb-0">
              <div className="bg-primary rounded-lg flex items-center justify-center" style={{ width: '32px', height: '32px', flexShrink: 0 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d={item.icon} stroke="#FAF6EC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{item.label}</span>
            </div>
          ))}
        </div>

        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Go to Home')}
          <svg className="ml-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
