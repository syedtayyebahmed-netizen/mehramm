import BottomNav from '@components/BottomNav';

export const displayName = 'Notifications';
export const screenSize = 'mobile';

const notifications = [
  {
    id: 1,
    section: 'new',
    type: 'request_received',
    title: 'New contact request',
    body: 'A verified profile from Karachi sent you a contact request.',
    time: '10 min ago',
    unread: true,
    icon: 'user-plus',
    iconBg: '#E8F0EF',
    iconColor: '#0F3D3A',
  },
  {
    id: 2,
    section: 'new',
    type: 'request_accepted',
    title: 'Contact request accepted',
    body: 'S. Rizvi from Islamabad accepted your contact request. Contact details are now available.',
    time: '2 hrs ago',
    unread: true,
    icon: 'check-circle',
    iconBg: '#E8F5EE',
    iconColor: '#2D7A4F',
  },
  {
    id: 3,
    section: 'earlier',
    type: 'profile_approved',
    title: 'Profile approved',
    body: 'Your profile has been approved. You can now view and contact other profiles.',
    time: '1 day ago',
    unread: false,
    icon: 'shield',
    iconBg: '#E8F0EF',
    iconColor: '#0F3D3A',
  },
  {
    id: 4,
    section: 'earlier',
    type: 'request_declined',
    title: 'Contact request declined',
    body: 'A profile has declined your contact request.',
    time: '3 days ago',
    unread: false,
    icon: 'x-circle',
    iconBg: '#FDEDEB',
    iconColor: '#B03A2E',
  },
  {
    id: 5,
    section: 'earlier',
    type: 'profile_submitted',
    title: 'Profile submitted',
    body: 'Your profile was submitted for review. Our team will check your details.',
    time: '4 days ago',
    unread: false,
    icon: 'clock',
    iconBg: '#FEF3E2',
    iconColor: '#C17D2B',
  },
];

const iconPaths = {
  'user-plus': 'M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6',
  'check-circle': 'M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3',
  'shield': 'M12 2L3 7v6c0 5.25 3.75 10.15 9 11.25C17.25 23.15 21 18.25 21 13V7L12 2z M9 12l2 2 4-4',
  'x-circle': 'M22 12a10 10 0 11-20 0 10 10 0 0120 0zM15 9l-6 6M9 9l6 6',
  'clock': 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2',
};

export default function Notifications() {
  const newItems = notifications.filter(n => n.section === 'new');
  const earlierItems = notifications.filter(n => n.section === 'earlier');
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="font-body flex flex-col bg-background" style={{ minHeight: '844px' }}>
      {/* Header */}
      <div className="px-5 pt-12 pb-3 bg-background">
        <div className="flex items-center justify-between">
          <h1 className="font-headings text-foreground" style={{ fontSize: '24px', fontWeight: 700 }}>{t('Notifications')}</h1>
          {unreadCount > 0 && (
            <button className="text-primary font-body" style={{ fontSize: '13px', fontWeight: 500, minHeight: '44px', display: 'flex', alignItems: 'center' }}>
              {t('Mark all as read')}
            </button>
          )}
        </div>
        {unreadCount > 0 && (
          <div className="flex items-center gap-2 mt-1">
            <div className="bg-error rounded-full" style={{ width: '8px', height: '8px' }}></div>
            <span className="text-muted-foreground font-body" style={{ fontSize: '13px' }}>
              {unreadCount} {t('unread')}
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 px-5 pb-6">
        {/* New section */}
        <div className="mb-1 mt-2">
          <span className="text-foreground font-body" style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B665C' }}>{t('New')}</span>
        </div>
        <div className="flex flex-col gap-2 mb-5">
          {newItems.map((n) => (
            <a key={n.id} className="bg-surface rounded-xl p-4 flex gap-3 items-start" style={{ border: '1px solid #E5DFD0', background: n.unread ? '#FAFDF8' : '#FFFFFF', borderLeft: n.unread ? '3px solid #0F3D3A' : '1px solid #E5DFD0' }}>
              {/* Icon */}
              <div className="rounded-xl flex items-center justify-center" style={{ width: '40px', height: '40px', background: n.iconBg, flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d={iconPaths[n.icon]} stroke={n.iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: n.unread ? 600 : 500, lineHeight: '1.3' }}>{n.title}</span>
                  <div className="flex flex-col items-end gap-1" style={{ flexShrink: 0 }}>
                    <span className="text-muted-foreground font-body" style={{ fontSize: '11px' }}>{n.time}</span>
                    {n.unread && <div className="bg-primary rounded-full" style={{ width: '8px', height: '8px' }}></div>}
                  </div>
                </div>
                <p className="text-muted-foreground font-body mt-1" style={{ fontSize: '13px', lineHeight: '1.5' }}>{n.body}</p>
                {n.type === 'request_received' && (
                  <div className="flex gap-2 mt-3">
                    <button className="bg-primary text-primary-foreground rounded-lg font-body px-4" style={{ height: '36px', fontSize: '13px', fontWeight: 600 }}>
                      {t('View Request')}
                    </button>
                  </div>
                )}
                {n.type === 'request_accepted' && (
                  <div className="flex gap-2 mt-3">
                    <button className="bg-success-bg text-success rounded-lg font-body px-4" style={{ height: '36px', fontSize: '13px', fontWeight: 600, border: '1px solid #A8D5BC' }}>
                      {t('View Contact')}
                    </button>
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>

        {/* Earlier section */}
        <div className="mb-1">
          <span className="text-foreground font-body" style={{ fontSize: '13px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B665C' }}>{t('Earlier')}</span>
        </div>
        <div className="flex flex-col gap-2">
          {earlierItems.map((n) => (
            <a key={n.id} className="bg-surface rounded-xl p-4 flex gap-3 items-start" style={{ border: '1px solid #E5DFD0' }}>
              <div className="rounded-xl flex items-center justify-center" style={{ width: '40px', height: '40px', background: n.iconBg, flexShrink: 0, opacity: 0.8 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d={iconPaths[n.icon]} stroke={n.iconColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-foreground font-body" style={{ fontSize: '14px', fontWeight: 500, lineHeight: '1.3' }}>{n.title}</span>
                  <span className="text-muted-foreground font-body" style={{ fontSize: '11px', flexShrink: 0 }}>{n.time}</span>
                </div>
                <p className="text-muted-foreground font-body mt-1" style={{ fontSize: '13px', lineHeight: '1.5' }}>{n.body}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      <BottomNav active="notifications" />
    </div>
  );
}
