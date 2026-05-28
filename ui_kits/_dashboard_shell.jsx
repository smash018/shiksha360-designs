// Sidebar used across all dashboard kits. Persona color tints the nav-item active state.
const Sidebar = ({ items, persona = 'student' }) => {
  const [active, setActive] = React.useState(items[0]?.key);
  return (
    <aside className="sidebar">
      <BrandLockup />
      {items.map((item, i) => {
        if (item.divider) return <div key={i} className="nav-divider"/>;
        if (item.group) return <div key={i} className="nav-group-label">{item.group}</div>;
        return (
          <div key={item.key}
               className={`nav-item ${active === item.key ? 'active' : ''}`}
               onClick={() => setActive(item.key)}>
            <span className="nav-ico"><Icon name={item.icon} size={16}/></span>
            <span>{item.label}</span>
            {item.badge && <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, background: 'var(--accent-ink)', color: '#fff', padding: '2px 6px', borderRadius: 999 }}>{item.badge}</span>}
          </div>
        );
      })}
      <div style={{ marginTop: 'auto', padding: '12px 8px', display: 'flex', alignItems: 'center', gap: 10, borderTop: '1px solid var(--ink-100)', marginInline: -6, paddingTop: 16 }}>
        <Avatar initials={persona === 'student' ? 'AS' : persona === 'parent' ? 'RS' : 'MI'} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {persona === 'student' ? 'Aanya Sharma' : persona === 'parent' ? 'Rohit Sharma' : 'Ms. Iyer'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>
            {persona === 'student' ? 'Class IX-B · #23' : persona === 'parent' ? 'parent · 2 wards' : 'Physics · 4 classes'}
          </div>
        </div>
      </div>
    </aside>
  );
};

// Top bar with breadcrumb + search + bell + persona switcher hint
const Topbar = ({ title, subtitle, persona = 'student', onPersonaChange }) => (
  <header className="topbar">
    <div>
      <div className="eyebrow" style={{ marginBottom: 2 }}>{subtitle}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>{title}</div>
    </div>
    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-3)' }}>
          <Icon name="search" size={14}/>
        </div>
        <input className="input" placeholder="search" style={{ width: 220, padding: '8px 12px 8px 34px', fontSize: 13 }}/>
      </div>
      <PersonaToggle current={persona} onChange={onPersonaChange}/>
      <button className="btn btn-ghost" style={{ padding: 8 }}><Icon name="bell" size={18}/></button>
    </div>
  </header>
);

// Compact persona toggle for the dashboard topbars — quick demo of cross-persona switching
const PersonaToggle = ({ current, onChange }) => {
  const items = [
    { k: 'student', i: 'graduation-cap', l: 'student', href: '../student/index.html' },
    { k: 'parent', i: 'heart-handshake', l: 'parent', href: '../parent/index.html' },
    { k: 'staff', i: 'clipboard-list', l: 'staff', href: '../staff/index.html' },
  ];
  return (
    <div style={{ display: 'inline-flex', padding: 3, background: 'var(--paper-0)', border: '1px solid var(--ink-200)', borderRadius: 999, gap: 2 }}>
      {items.map(it => (
        <a key={it.k}
           href={it.k !== current ? it.href : undefined}
           title={`switch to ${it.l}`}
           style={{
             display: 'inline-flex', alignItems: 'center', gap: 4,
             padding: '6px 10px', borderRadius: 999, cursor: 'pointer',
             fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 11,
             background: current === it.k ? 'var(--ink-900)' : 'transparent',
             color: current === it.k ? 'var(--paper-50)' : 'var(--fg-3)',
             textDecoration: 'none',
             transition: 'all var(--t-fast) var(--ease)',
           }}>
          <Icon name={it.i} size={12}/>
          {it.l}
        </a>
      ))}
    </div>
  );
};

// Small dot button used in many places (delete, more, options)
const IconBtn = ({ name, onClick, title }) => (
  <button className="btn btn-ghost" style={{ padding: 6 }} onClick={onClick} title={title}>
    <Icon name={name} size={16}/>
  </button>
);

// Section header used in dashboard pages
const SectionHeader = ({ title, action }) => (
  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 }}>
    <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, color: 'var(--ink-900)', letterSpacing: '-0.01em' }}>{title}</h2>
    {action}
  </div>
);

Object.assign(window, { Sidebar, Topbar, PersonaToggle, IconBtn, SectionHeader });
