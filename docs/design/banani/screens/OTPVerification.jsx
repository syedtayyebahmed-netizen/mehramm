export const displayName = 'OTP Verification';
export const screenSize = 'mobile';

export default function OTPScreen() {
  const digits = ['3', '8', '2', '', '', ''];
  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="flex items-center px-6 pt-12 pb-4">
        <button className="flex items-center justify-center" style={{ width: '44px', height: '44px', marginLeft: '-8px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M11 6l-6 6 6 6" stroke="#1C1A17" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="flex flex-col flex-1 px-6 pb-10">
        {/* Icon */}
        <div className="bg-secondary rounded-xl flex items-center justify-center mb-6" style={{ width: '64px', height: '64px' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.01 2.18C0 1.1.9 0 1.92 0h3a2 2 0 012 1.72c.13.97.37 1.92.72 2.83a2 2 0 01-.45 2.11L5.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.91.35 1.86.59 2.83.72A2 2 0 0122 16.92z" fill="#0F3D3A" opacity="0.7"/>
          </svg>
        </div>

        <h1 className="font-headings text-foreground mb-2" style={{ fontSize: '26px', fontWeight: 700 }}>{t('Verify your number')}</h1>
        <p className="text-muted-foreground mb-1 text-base leading-relaxed">
          {t('We sent a 6-digit code to')}
        </p>
        <div className="flex items-center gap-2 mb-8">
          <span className="text-foreground font-body" style={{ fontWeight: 600 }}>+92 3XX XXX XXXX</span>
          <a className="text-primary font-body" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Edit')}</a>
        </div>

        {/* 6 OTP boxes */}
        <div className="flex gap-3 mb-3">
          {digits.map((d, i) => (
            <div
              key={i}
              className="flex-1 flex items-center justify-center rounded-lg font-headings"
              style={{
                height: '56px',
                border: d ? '2px solid #0F3D3A' : i === 3 ? '2px solid #0F3D3A' : '1.5px solid #E5DFD0',
                background: d ? '#FAF6EC' : i === 3 ? '#FAF6EC' : '#F5F1E8',
                fontSize: '22px',
                fontWeight: 700,
                color: '#1C1A17',
              }}
            >
              {d || (i === 3 ? <span style={{ width: '2px', height: '24px', background: '#0F3D3A', display: 'block', borderRadius: '1px' }}></span> : '')}
            </div>
          ))}
        </div>

        {/* Incorrect code error */}
        <div className="rounded-lg px-4 py-3 mb-6 flex items-start gap-2" style={{ background: '#FDEDEB', border: '1px solid #F5C6C2' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#B03A2E" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#B03A2E" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-error font-body" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {t('The code you entered is incorrect. Please try again.')}
          </p>
        </div>

        {/* Verify button */}
        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body mb-6" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Verify and Continue')}
        </button>

        {/* Resend */}
        <div className="flex items-center justify-center gap-1">
          <p className="text-muted-foreground font-body" style={{ fontSize: '14px' }}>{t("Didn't receive it?")}</p>
          <div className="flex items-center gap-1">
            <span className="text-muted-foreground font-body" style={{ fontSize: '14px' }}>{t('Resend in')}</span>
            <span className="text-primary font-body" style={{ fontSize: '14px', fontWeight: 600 }}>00:42</span>
          </div>
        </div>

        {/* Expired state note */}
        <div className="mt-8 rounded-lg px-4 py-3 flex items-start gap-2" style={{ background: '#FEF3E2', border: '1px solid #F0D5A8' }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#C17D2B" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#C17D2B" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="font-body" style={{ fontSize: '13px', lineHeight: '1.5', color: '#C17D2B' }}>
            {t('This code will expire in 10 minutes. Request a new one if it expires.')}
          </p>
        </div>
      </div>
    </div>
  );
}
