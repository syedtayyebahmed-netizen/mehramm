export const displayName = 'Login Screen';
export const screenSize = 'mobile';

export default function LoginScreen() {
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
        {/* Logo small */}
        <div className="mb-6" style={{ width: '52px', height: '52px' }}>
          <img
            src="https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F3476052c-c717-40eb-b670-bc35bc79383b?alt=media&token=6ba88e9c-34ee-4c56-b0ed-712f7134a925"
            alt="Mehramm"
            style={{ width: '52px', height: '52px', objectFit: 'contain' }}
          />
        </div>
        <h1 className="font-headings text-foreground mb-1" style={{ fontSize: '28px', fontWeight: 700 }}>{t('Welcome back')}</h1>
        <p className="text-muted-foreground mb-8 text-base">{t('Log in to continue to Mehramm.')}</p>

        {/* Phone / Email field */}
        <div className="mb-4">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Phone number or email')}</label>
          <div className="bg-input rounded-lg px-4 flex items-center" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-muted-foreground text-base">{t('Enter phone or email')}</span>
          </div>
        </div>

        {/* Password field */}
        <div className="mb-2">
          <label className="text-foreground font-body mb-2 block" style={{ fontSize: '14px', fontWeight: 500 }}>{t('Password')}</label>
          <div className="bg-input rounded-lg px-4 flex items-center justify-between" style={{ height: '52px', border: '1.5px solid #E5DFD0' }}>
            <span className="text-muted-foreground text-base">{'••••••••'}</span>
            <button className="flex items-center justify-center" style={{ minWidth: '44px', height: '44px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#6B665C" strokeWidth="1.5"/>
                <circle cx="12" cy="12" r="3" stroke="#6B665C" strokeWidth="1.5"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Forgot password */}
        <div className="flex justify-end mb-6">
          <a className="text-primary font-body" style={{ fontSize: '14px', fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
            {t('Forgot password?')}
          </a>
        </div>

        {/* Error state example */}
        <div className="rounded-lg px-4 py-3 mb-5 flex items-start gap-3" style={{ background: '#FDEDEB', border: '1px solid #F5C6C2' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ marginTop: '1px', flexShrink: 0 }}>
            <circle cx="12" cy="12" r="10" stroke="#B03A2E" strokeWidth="1.5"/>
            <path d="M12 8v4M12 16h.01" stroke="#B03A2E" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <p className="text-error font-body" style={{ fontSize: '13px', lineHeight: '1.5' }}>
            {t('The password you entered is incorrect. Please try again.')}
          </p>
        </div>

        {/* Log In button */}
        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body mb-4" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Log In')}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 bg-border" style={{ height: '1px' }}></div>
          <span className="text-muted-foreground text-sm">{t('or')}</span>
          <div className="flex-1 bg-border" style={{ height: '1px' }}></div>
        </div>

        {/* Google */}
        <button className="w-full bg-surface rounded-lg flex items-center justify-center gap-3 font-body mb-8" style={{ height: '52px', fontWeight: 500, fontSize: '15px', border: '1.5px solid #E5DFD0' }}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          {t('Continue with Google')}
        </button>

        {/* Create account link */}
        <p className="text-center text-base font-body" style={{ color: '#6B665C' }}>
          {t("Don't have an account?")}{' '}
          <a className="text-primary" style={{ fontWeight: 600 }}>{t('Create Account')}</a>
        </p>

        {/* Terms */}
        <p className="text-muted-foreground text-center mt-4 font-body" style={{ fontSize: '12px', lineHeight: '1.6' }}>
          <a className="text-muted-foreground" style={{ textDecoration: 'underline' }}>{t('Terms of Use')}</a>
          {'  ·  '}
          <a className="text-muted-foreground" style={{ textDecoration: 'underline' }}>{t('Privacy Policy')}</a>
        </p>
      </div>
    </div>
  );
}
