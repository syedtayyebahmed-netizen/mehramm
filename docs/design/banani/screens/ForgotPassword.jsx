export const displayName = 'Forgot Password';
export const screenSize = 'mobile';

export default function ForgotPassword() {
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
        {/* Step progress */}
        <div className="flex gap-2 mb-8">
          {[1,2,3,4].map(step => (
            <div key={step} className="flex-1 rounded-full" style={{ height: '4px', background: step === 1 ? '#0F3D3A' : '#E5DFD0' }}></div>
          ))}
        </div>

        {/* Icon */}
        <div className="bg-secondary rounded-xl flex items-center justify-center mb-6" style={{ width: '64px', height: '64px' }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="11" width="18" height="11" rx="2" stroke="#0F3D3A" strokeWidth="1.5"/>
            <path d="M7 11V7a5 5 0 0110 0v4" stroke="#0F3D3A" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="12" cy="16" r="1.5" fill="#0F3D3A"/>
          </svg>
        </div>

        <h1 className="font-headings text-foreground mb-2" style={{ fontSize: '26px', fontWeight: 700 }}>{t('Reset your password')}</h1>
        <p className="text-muted-foreground mb-8 text-base leading-relaxed">
          {t('Enter the phone number or email linked to your account. We will send you a code.')}
        </p>

        {/* Input */}
        <div className="mb-6">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Phone number or email')}</label>
          <div className="bg-input rounded-lg px-4 flex items-center" style={{ height: '52px', border: '1.5px solid #0F3D3A' }}>
            <span className="text-foreground text-base">{'ahmed@email.com'}</span>
          </div>
        </div>

        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body mb-4" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Send Verification Code')}
        </button>

        <a className="text-center text-primary font-body" style={{ fontWeight: 500, fontSize: '14px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {t('Back to Log In')}
        </a>

        {/* Step 4 success state preview */}
        <div className="mt-10 rounded-xl px-5 py-6 flex flex-col items-center" style={{ background: '#E8F5EE', border: '1.5px solid #A8D5BC' }}>
          <div className="bg-success rounded-full flex items-center justify-center mb-3" style={{ width: '48px', height: '48px' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#FAF6EC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p className="text-success font-headings text-center mb-1" style={{ fontWeight: 700, fontSize: '17px' }}>{t('Password changed')}</p>
          <p className="text-success text-center font-body" style={{ fontSize: '13px', opacity: 0.85 }}>
            {t('Your password has been changed. You can now log in.')}
          </p>
          <button className="mt-4 bg-success text-primary-foreground rounded-lg flex items-center justify-center font-body" style={{ height: '46px', fontWeight: 600, fontSize: '15px', width: '100%' }}>
            {t('Return to Log In')}
          </button>
        </div>
      </div>
    </div>
  );
}
