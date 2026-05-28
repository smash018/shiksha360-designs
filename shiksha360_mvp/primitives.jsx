// Shared primitives — icons, badges, plunk button, mini chart helpers.
// Stays small; surface-specific UI lives in parent.jsx / teacher.jsx / erp.jsx.

// === Icon — Lucide-style minimal stroked SVGs ===
const ICON_PATHS = {
  'circle-check':  <><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></>,
  'circle-x':      <><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></>,
  'clock':         <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
  'hourglass':     <><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></>,
  'check-check':   <><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></>,
  'check':         <path d="M20 6 9 17l-5-5"/>,
  'x':             <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
  'alert-triangle':<><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></>,
  'lock':          <><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  'home':          <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></>,
  'book-open':     <><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></>,
  'calendar':      <><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></>,
  'wallet':        <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></>,
  'bell':          <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
  'menu':          <><path d="M3 12h18"/><path d="M3 6h18"/><path d="M3 18h18"/></>,
  'search':        <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
  'chevron-right': <path d="m9 18 6-6-6-6"/>,
  'chevron-down':  <path d="m6 9 6 6 6-6"/>,
  'chevron-left':  <path d="m15 18-6-6 6-6"/>,
  'arrow-right':   <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  'arrow-up-right':<><path d="M7 7h10v10"/><path d="M7 17 17 7"/></>,
  'users':         <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
  'user':          <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
  'graduation':    <><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></>,
  'flag':          <><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></>,
  'trending-up':   <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></>,
  'trending-down': <><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/></>,
  'plus':          <><path d="M5 12h14"/><path d="M12 5v14"/></>,
  'send':          <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
  'paperclip':     <><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 17.99 8.83l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></>,
  'list':          <><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></>,
  'sliders':       <><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></>,
  'pie':           <><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></>,
  'building':      <><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01"/><path d="M9 12v.01"/><path d="M9 15v.01"/><path d="M9 18v.01"/></>,
  'megaphone':     <><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></>,
  'gear':          <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></>,
  'inbox':         <><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></>,
  'mail':          <><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></>,
  'rupee':         <><path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3a6 6 0 0 0 0-12"/></>,
  'eye':           <><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>,
  'download':      <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></>,
  'refresh':       <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></>,
  'briefcase':     <><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
  'sparkle':       <path d="M12 2 9.5 9.5 2 12l7.5 2.5L12 22l2.5-7.5L22 12l-7.5-2.5z"/>,
};
const Icon = ({ name, size = 16, stroke = 1.6, style }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none"
       stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
       style={style} aria-hidden="true">
    {ICON_PATHS[name] || ICON_PATHS['circle-check']}
  </svg>
);

// === Status pair (icon + label + semantic color) ===
const Status = ({ kind, label, size = 11 }) => {
  const map = {
    present:   { i: 'circle-check',   k: 's' },
    absent:    { i: 'circle-x',       k: 'd' },
    late:      { i: 'clock',          k: 'w' },
    pending:   { i: 'hourglass',      k: 'w' },
    approved:  { i: 'check-check',    k: 's' },
    rejected:  { i: 'x',              k: 'd' },
    escalated: { i: 'alert-triangle', k: 'd' },
    locked:    { i: 'lock',           k: 'l' },
    upcoming:  { i: 'clock',          k: 'i' },
    paid:      { i: 'circle-check',   k: 's' },
    overdue:   { i: 'alert-triangle', k: 'd' },
    submitted: { i: 'check-check',    k: 's' },
    review:    { i: 'eye',            k: 'i' },
  };
  const m = map[kind] || { i: 'circle-check', k: 'n' };
  return (
    <span className={`badge badge-${m.k}`} style={{ fontSize: size }}>
      <Icon name={m.i} size={size + 1} stroke={2}/> {label || kind}
    </span>
  );
};

// === Plunk button (NeoPop-inspired hero CTA) ===
const Plunk = ({ children, variant = '', full = false, sm = false, icon, onClick, style = {} }) => (
  <button className={`plunk ${variant ? 'plunk-' + variant : ''} ${full ? 'plunk-full' : ''} ${sm ? 'plunk-sm' : ''}`}
          onClick={onClick} style={style}>
    <span className="plunk-face">
      {icon && <Icon name={icon} size={sm ? 14 : 16} stroke={2}/>}
      {children}
    </span>
  </button>
);

// === Avatar ===
const Avatar = ({ initials, size = 36, tone = 'n' }) => {
  const map = {
    n: { bg: 'var(--n150)', fg: 'var(--n700)' },
    brand: { bg: 'var(--brand-lt)', fg: 'var(--brand-tx)' },
    d: { bg: 'var(--d-bg)', fg: 'var(--d-tx)' },
    w: { bg: 'var(--w-bg)', fg: 'var(--w-tx)' },
  }[tone] || { bg: 'var(--n150)', fg: 'var(--n700)' };
  return (
    <div style={{
      width: size, height: size, borderRadius: 999,
      background: map.bg, color: map.fg,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--f-body)', fontWeight: 600, fontSize: size * 0.36,
      flexShrink: 0,
    }}>{initials}</div>
  );
};

// === Sparkline ===
const Spark = ({ data, w = 80, h = 24, color = 'var(--brand)' }) => {
  if (!data || !data.length) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const rng = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / rng) * (h - 4) - 2}`).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx={(data.length - 1) / (data.length - 1) * w} cy={h - ((data[data.length-1] - min) / rng) * (h - 4) - 2} r="2" fill={color}/>
    </svg>
  );
};

// === Tiny bar chart for ERP ===
const MiniBars = ({ data, w = 220, h = 60, color = 'var(--brand)' }) => {
  const max = Math.max(...data);
  const bw = w / data.length;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {data.map((v, i) => (
        <rect key={i} x={i * bw + 2} y={h - (v / max) * h} width={bw - 4} height={(v / max) * h}
              fill={color} opacity={i === data.length - 1 ? 1 : 0.55}/>
      ))}
    </svg>
  );
};

Object.assign(window, { Icon, Status, Plunk, Avatar, Spark, MiniBars });
