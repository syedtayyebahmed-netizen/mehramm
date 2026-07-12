// Reusable verified badge component
export const displayName = 'Verified Badge';
export const shortDescription = 'Compact verified identity badge with shield icon';

export default function VerifiedBadge({ size = 'md' }) {
  const configs = {
    sm: { px: '6px', py: '2px', iconSize: 10, fontSize: '10px', gap: '3px' },
    md: { px: '8px', py: '3px', iconSize: 12, fontSize: '12px', gap: '4px' },
    lg: { px: '10px', py: '4px', iconSize: 14, fontSize: '13px', gap: '5px' },
  };
  const c = configs[size] || configs.md;

  return (
    <div
      className="flex items-center rounded-full"
      style={{
        background: '#E8F5EE',
        border: '1px solid #A8D5BC',
        paddingLeft: c.px,
        paddingRight: c.px,
        paddingTop: c.py,
        paddingBottom: c.py,
        gap: c.gap,
        display: 'inline-flex',
      }}
    >
      <svg width={c.iconSize} height={c.iconSize} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z"
          fill="#2D7A4F"
          opacity="0.15"
        />
        <path
          d="M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z"
          stroke="#2D7A4F"
          strokeWidth="1.5"
        />
        <path d="M9 12l2 2 4-4" stroke="#2D7A4F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-success font-body" style={{ fontSize: c.fontSize, fontWeight: 600 }}>
        {t('Verified')}
      </span>
    </div>
  );
}
