export const displayName = 'Splash Screen';
export const screenSize = 'mobile';

export default function SplashScreen() {
  return (
    <div className="bg-primary font-body flex flex-col items-center justify-between min-h-full" style={{ minHeight: '844px', background: 'linear-gradient(160deg, #0F3D3A 0%, #0a2927 100%)' }}>
      {/* Top decorative element */}
      <div className="flex-1 flex flex-col items-center justify-center px-8" style={{ paddingTop: '120px' }}>
        {/* Logo container */}
        <div className="flex flex-col items-center">
          <div className="mb-8" style={{ width: '140px', height: '140px' }}>
            <img
              src="https://firebasestorage.googleapis.com/v0/b/banani-prod.appspot.com/o/reference-images%2F3476052c-c717-40eb-b670-bc35bc79383b?alt=media&token=6ba88e9c-34ee-4c56-b0ed-712f7134a925"
              alt="Mehramm"
              style={{ width: '140px', height: '140px', objectFit: 'contain' }}
            />
          </div>
        </div>

        {/* Tagline */}
        <p className="text-accent text-center font-body" style={{ fontSize: '14px', letterSpacing: '0.04em', opacity: 0.9, marginTop: '8px' }}>
          {t('Trusted connections for Syed families.')}
        </p>
      </div>

      {/* Bottom loading indicator */}
      <div className="flex flex-col items-center pb-16" style={{ paddingBottom: '80px' }}>
        {/* Loading dots */}
        <div className="flex gap-2 mb-8">
          <div className="bg-accent rounded-full" style={{ width: '8px', height: '8px', opacity: 1 }}></div>
          <div className="bg-accent rounded-full" style={{ width: '8px', height: '8px', opacity: 0.5 }}></div>
          <div className="bg-accent rounded-full" style={{ width: '8px', height: '8px', opacity: 0.3 }}></div>
        </div>
        <p className="text-primary-foreground text-xs text-center" style={{ opacity: 0.4 }}>
          {t('© 2025 Mehramm')}
        </p>
      </div>
    </div>
  );
}
