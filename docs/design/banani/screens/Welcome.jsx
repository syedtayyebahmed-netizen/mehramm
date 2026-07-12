export const displayName = 'Welcome Screen';
export const screenSize = 'mobile';

export default function WelcomeScreen() {
  return (
    <div className="font-body flex flex-col bg-ivory" style={{ minHeight: '844px', background: '#FAF6EC' }}>
      {/* Teal top section */}
      <div className="flex flex-col items-center justify-end px-8 pb-10" style={{ background: 'linear-gradient(160deg, #0F3D3A 0%, #0a2927 100%)', minHeight: '380px' }}>
        {/* Logo */}
        <div className="mb-5" style={{ width: '120px', height: '120px' }}>
          <img
            src="https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F3476052c-c717-40eb-b670-bc35bc79383b?alt=media&token=6ba88e9c-34ee-4c56-b0ed-712f7134a925"
            alt="Mehramm"
            style={{ width: '120px', height: '120px', objectFit: 'contain' }}
          />
        </div>
        {/* Purpose statement */}
        <p className="text-primary-foreground text-center font-body" style={{ fontSize: '15px', lineHeight: '1.6', opacity: 0.85, maxWidth: '280px' }}>
          {t('A safe and private matrimonial platform for Syed families in Pakistan.')}
        </p>
      </div>

      {/* Curved divider */}
      <div style={{ background: 'linear-gradient(160deg, #0F3D3A 0%, #0a2927 100%)', height: '28px', position: 'relative' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '28px', background: '#FAF6EC', borderRadius: '24px 24px 0 0' }}></div>
      </div>

      {/* Bottom action section */}
      <div className="flex flex-col flex-1 px-6 pt-6 pb-10">
        {/* Trust note */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="bg-accent rounded-full flex items-center justify-center" style={{ width: '20px', height: '20px', flexShrink: 0 }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z" fill="#FAF6EC"/>
            </svg>
          </div>
          <p className="text-muted-foreground font-body text-center" style={{ fontSize: '13px', fontWeight: 500 }}>
            {t('Identity-checked profiles. Private by default.')}
          </p>
        </div>

        {/* CTA Buttons */}
        <button className="w-full bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-body mb-3" style={{ height: '54px', fontWeight: 600, fontSize: '16px' }}>
          {t('Create Account')}
        </button>
        <button className="w-full bg-surface text-primary rounded-lg flex items-center justify-center font-body" style={{ height: '54px', fontWeight: 600, fontSize: '16px', border: '1.5px solid #0F3D3A' }}>
          {t('Log In')}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 bg-border" style={{ height: '1px' }}></div>
          <span className="text-muted-foreground text-sm">{t('or')}</span>
          <div className="flex-1 bg-border" style={{ height: '1px' }}></div>
        </div>

        {/* Google */}
        <button className="w-full bg-surface rounded-lg flex items-center justify-center gap-3 font-body" style={{ height: '52px', fontWeight: 500, fontSize: '15px', border: '1.5px solid #E5DFD0' }}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          {t('Continue with Google')}
        </button>

        {/* Terms */}
        <p className="text-muted-foreground text-center mt-6 font-body" style={{ fontSize: '12px', lineHeight: '1.6' }}>
          {t('By continuing, you agree to our')}{' '}
          <a className="text-primary" style={{ fontWeight: 500 }}>{t('Terms of Use')}</a>
          {' '}{t('and')}{' '}
          <a className="text-primary" style={{ fontWeight: 500 }}>{t('Privacy Policy')}</a>
        </p>
      </div>
    </div>
  );
}
