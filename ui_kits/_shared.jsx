// Shared icons (Lucide subset) and small helpers used across all UI kits.
const Icon = ({ name, size = 16, stroke = 1.5, style }) => {
  const paths = {
    'credit-card': <><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/></>,
    'building': <><rect x="4" y="3" width="16" height="18"/><path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01"/></>,
    'qr-code': <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/></>,
    'shield-check': <><path d="M12 2 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></>,
    'graduation-cap': <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    'book-open': <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>,
    'clipboard-list': <><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/></>,
    'calendar': <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    'bell': <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></>,
    'message-square': <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
    'heart-handshake': <><path d="M20 12V8H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M20 13c1 1 1 2 0 3l-3 3a2 2 0 0 1-3 0l-3-3"/><path d="M14 14l-2-2-3 3"/></>,
    'receipt': <><path d="M4 2v20l3-2 3 2 3-2 3 2 3-2 1 2V2z"/><path d="M16 8H8M16 12H8M13 16H8"/></>,
    'users': <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    'settings': <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .4 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>,
    'search': <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
    'check': <><path d="m4 12 6 6 10-14"/></>,
    'check-circle': <><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></>,
    'circle': <><circle cx="12" cy="12" r="9"/></>,
    'trending-up': <><path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/></>,
    'trending-down': <><path d="m3 7 6 6 4-4 8 8"/><path d="M21 17h-7v-7"/></>,
    'arrow-right': <><path d="M5 12h14M13 5l7 7-7 7"/></>,
    'arrow-down': <><path d="M12 5v14M5 12l7 7 7-7"/></>,
    'arrow-up-right': <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
    'user': <><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/></>,
    'file-text': <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6M9 9h2"/></>,
    'home': <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></>,
    'clock': <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
    'plus': <><path d="M12 5v14M5 12h14"/></>,
    'menu': <><path d="M3 6h18M3 12h18M3 18h18"/></>,
    'chevron-down': <><path d="m6 9 6 6 6-6"/></>,
    'chevron-right': <><path d="m9 6 6 6-6 6"/></>,
    'flag': <><path d="M4 22V4"/><path d="M4 4h13l-2 5 2 5H4"/></>,
    'download': <><path d="M12 3v13M5 12l7 7 7-7"/><path d="M5 21h14"/></>,
    'paperclip': <><path d="m21 12-9 9a5 5 0 0 1-7-7l9-9a3 3 0 0 1 4 4l-9 9a1 1 0 0 1-1-1l8-8"/></>,
    'send': <><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></>,
    'edit': <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="m18.5 2.5 3 3L12 15l-4 1 1-4z"/></>,
    'star': <><polygon points="12 2 15 9 22 9 17 14 19 22 12 17 5 22 7 14 2 9 9 9"/></>,
  };
  return (
    <span className="ico" style={style}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        {paths[name] || <circle cx="12" cy="12" r="9"/>}
      </svg>
    </span>
  );
};

const BrandLockup = ({ size = 'sm' }) => (
  <div className="brand-lockup">
    <div className="brand-mono">s</div>
    <div className="brand-wm">shiksha<span className="num">360</span></div>
  </div>
);

const Avatar = ({ initials = 'AS', size = 32 }) => (
  <div className="avatar" style={{ width: size, height: size, fontSize: size * 0.38 }}>{initials}</div>
);

const Pill = ({ kind = 'neutral', children, dot = true }) => (
  <span className={`pill pill-${kind}`}>
    {dot && kind !== 'neutral' && kind !== 'accent' && <span className="dot" style={{ background: 'currentColor' }}/>}
    {children}
  </span>
);

const Card = ({ children, elevated = false, style, onClick }) => (
  <div className={`card ${elevated ? 'card-elev' : ''}`} style={style} onClick={onClick}>{children}</div>
);

Object.assign(window, { Icon, BrandLockup, Avatar, Pill, Card });
