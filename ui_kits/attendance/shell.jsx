// Attendance module shell — sidebar router, topbar, role-aware nav, tweak handling.

const ATTENDANCE_NAV = [
  { key: 'live',     icon: 'clock',          label: 'live now',           roles: ['admin','teacher'] },
  { key: 'roster',   icon: 'check-circle',   label: 'class roster',       roles: ['admin','teacher'] },
  { key: 'staff',    icon: 'users',          label: 'staff log',          roles: ['admin'] },
  { key: 'alerts',   icon: 'bell',           label: 'absence alerts',     roles: ['admin','teacher'], badgeKey: 'alerts' },
  { key: 'leave',    icon: 'flag',           label: 'leave requests',     roles: ['admin','teacher','parent','student'], badgeKey: 'leave' },
  { key: 'reports',  icon: 'trending-up',    label: 'reports',            roles: ['admin','teacher','parent'] },
];

// Tweak defaults — host rewrites this block on disk via __edit_mode_set_keys.
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "role": "admin",
  "sidebarCollapsed": false,
  "showBadges": true,
  "rosterMode": "photos"
}/*EDITMODE-END*/;

const ROLE_LABEL = {
  admin:   { name: 'Ms. Iyer',     sub: 'Head of School', initials: 'MI' },
  teacher: { name: 'Ms. Iyer',     sub: 'Physics · 4 classes', initials: 'MI' },
  parent:  { name: 'Mr. Sharma',   sub: 'parent · 2 wards', initials: 'RS' },
  student: { name: 'Aanya Sharma', sub: 'Class IX-B · #1',  initials: 'AS' },
};

// Sidebar that respects collapsed state + role filtering
const ModuleSidebar = ({ route, onNavigate, collapsed, role, showBadges }) => {
  const me = ROLE_LABEL[role];
  const filtered = ATTENDANCE_NAV.filter(n => n.roles.includes(role));
  const badgeMap = { alerts: 3, leave: 2 };
  return (
    <aside className="sidebar" style={{
      width: collapsed ? 64 : 240,
      padding: collapsed ? '20px 8px' : '20px 14px',
      transition: 'width var(--t-base) var(--ease), padding var(--t-base) var(--ease)',
      overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '4px 0 16px' : '4px 8px 16px', justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <div className="brand-mono">s</div>
        {!collapsed && <div className="brand-wm">shiksha<span className="num">360</span></div>}
      </div>

      {!collapsed && <div className="nav-group-label">attendance</div>}
      {filtered.map(item => {
        const badge = item.badgeKey && showBadges ? badgeMap[item.badgeKey] : null;
        return (
          <div key={item.key}
               className={`nav-item ${route === item.key ? 'active' : ''}`}
               onClick={() => onNavigate(item.key)}
               title={collapsed ? item.label : undefined}
               style={{ justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? '9px 0' : '9px 12px' }}>
            <span className="nav-ico"><Icon name={item.icon} size={16}/></span>
            {!collapsed && <span>{item.label}</span>}
            {!collapsed && badge && <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, background: 'var(--accent-ink)', color: '#fff', padding: '2px 6px', borderRadius: 999 }}>{badge}</span>}
            {collapsed && badge && (
              <span style={{ position: 'absolute', marginLeft: 22, marginTop: -14, width: 8, height: 8, borderRadius: 999, background: 'var(--accent-ink)' }}/>
            )}
          </div>
        );
      })}

      {!collapsed && <div className="nav-divider"/>}
      {!collapsed && <div className="nav-group-label">other modules</div>}
      {[
        { k: 'adm',   i: 'users',          l: 'admissions' },
        { k: 'crs',   i: 'book-open',      l: 'course design' },
        { k: 'tt',    i: 'calendar',       l: 'timetable' },
        { k: 'exam',  i: 'clipboard-list', l: 'exams' },
      ].map(m => (
        <div key={m.k} className="nav-item" title={collapsed ? m.l : undefined}
             style={{ opacity: 0.55, justifyContent: collapsed ? 'center' : 'flex-start', padding: collapsed ? '9px 0' : '9px 12px' }}>
          <span className="nav-ico"><Icon name={m.i} size={16}/></span>
          {!collapsed && <span>{m.l}</span>}
        </div>
      ))}

      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 10,
                    borderTop: '1px solid var(--ink-100)', marginInline: collapsed ? -2 : -6,
                    padding: collapsed ? '14px 4px 0' : '16px 8px 0',
                    justifyContent: collapsed ? 'center' : 'flex-start' }}>
        <Avatar initials={me.initials}/>
        {!collapsed && (
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{me.name}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>{me.sub}</div>
          </div>
        )}
      </div>
    </aside>
  );
};

// Topbar: breadcrumb on left, command palette + bell on right.
const ModuleTopbar = ({ route, role, showBadges, onOpenCmd }) => {
  const labelMap = {
    live: 'live now', roster: 'class roster', staff: 'staff log',
    alerts: 'absence alerts', leave: 'leave requests', reports: 'reports',
  };
  const crumb = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--fg-3)', fontSize: 12 }}>
      <span>attendance</span>
      <Icon name="chevron-right" size={12}/>
      <span style={{ color: 'var(--ink-900)', fontWeight: 600 }}>{labelMap[route]}</span>
    </div>
  );
  return (
    <header className="topbar" style={{ gap: 24 }}>
      <div>
        {crumb}
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em', marginTop: 2 }}>
          {labelMap[route]} <span style={{ color: 'var(--fg-3)', fontWeight: 500, fontSize: 13, marginLeft: 6 }}>· {TODAY}</span>
        </div>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={onOpenCmd} title="open command palette"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  background: 'var(--paper-0)', border: '1px solid var(--ink-200)',
                  padding: '7px 10px 7px 12px', borderRadius: 3,
                  color: 'var(--fg-3)', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12,
                  minWidth: 220,
                }}>
          <Icon name="search" size={14}/>
          <span>search students, classes…</span>
          <span style={{ marginLeft: 'auto', display: 'inline-flex', gap: 3 }}>
            <kbd style={kbdStyle}>⌘</kbd><kbd style={kbdStyle}>K</kbd>
          </span>
        </button>
        <div style={{ position: 'relative' }}>
          <button className="btn btn-ghost" style={{ padding: 8 }} title="notifications">
            <Icon name="bell" size={18}/>
          </button>
          {showBadges && (
            <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: 999, background: 'var(--danger)', border: '1.5px solid var(--paper-50)' }}/>
          )}
        </div>
        <div style={{ width: 1, height: 24, background: 'var(--ink-200)' }}/>
        <RoleBadge role={role}/>
      </div>
    </header>
  );
};

const kbdStyle = {
  fontFamily: 'var(--font-mono)', fontSize: 10, padding: '1px 5px',
  background: 'var(--ink-100)', borderRadius: 2, color: 'var(--fg-2)',
  border: '1px solid var(--ink-200)',
};

const RoleBadge = ({ role }) => {
  const me = ROLE_LABEL[role];
  const tone = { admin: 'var(--accent-ink)', teacher: 'var(--ink-900)', parent: 'var(--ink-700)', student: 'var(--ink-700)' }[role];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 4px 4px 10px', border: '1px solid var(--ink-200)', borderRadius: 999, background: 'var(--paper-0)' }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{role}</div>
      <Avatar initials={me.initials} size={28}/>
    </div>
  );
};

// Command palette — Cmd+K
const CommandPalette = ({ open, onClose, onJump }) => {
  const [q, setQ] = React.useState('');
  const ref = React.useRef(null);
  React.useEffect(() => { if (open) setTimeout(() => ref.current?.focus(), 50); }, [open]);
  if (!open) return null;
  const actions = [
    { kind: 'nav', label: 'jump to live attendance', sub: 'today', go: 'live', icon: 'clock' },
    { kind: 'nav', label: 'open class roster · IX-B',  sub: 'Period 2 · Physics', go: 'roster', icon: 'check-circle' },
    { kind: 'nav', label: 'staff log',                  sub: '38 of 42 in', go: 'staff', icon: 'users' },
    { kind: 'nav', label: 'absence alerts',             sub: '3 unscheduled today', go: 'alerts', icon: 'bell' },
    { kind: 'nav', label: 'leave requests',             sub: '2 pending approval', go: 'leave', icon: 'flag' },
    { kind: 'nav', label: 'attendance reports',         sub: '14d series · 95% avg', go: 'reports', icon: 'trending-up' },
    { kind: 'student', label: 'Diya Nair · IX-B #4',    sub: 'absent today · no leave', go: 'alerts', icon: 'user' },
    { kind: 'student', label: 'Aanya Sharma · IX-B #1', sub: 'present · period 2', go: 'roster', icon: 'user' },
    { kind: 'action',  label: 'mark all present · IX-B',sub: 'one-tap', go: 'roster', icon: 'check' },
  ];
  const filtered = actions.filter(a => a.label.toLowerCase().includes(q.toLowerCase()) || a.sub.toLowerCase().includes(q.toLowerCase()));
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(26,26,29,0.32)', zIndex: 200,
      display: 'flex', justifyContent: 'center', paddingTop: '12vh',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--paper-0)', width: 540, maxWidth: '92vw', borderRadius: 4,
        boxShadow: 'var(--shadow-3)', border: '1px solid var(--ink-200)', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--ink-100)' }}>
          <Icon name="search" size={16} style={{ color: 'var(--fg-3)' }}/>
          <input ref={ref} value={q} onChange={e => setQ(e.target.value)}
                 placeholder="search students, classes, actions…"
                 style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'var(--font-body)', fontSize: 15, background: 'transparent', color: 'var(--fg-1)' }}/>
          <kbd style={kbdStyle}>esc</kbd>
        </div>
        <div style={{ maxHeight: 360, overflow: 'auto' }}>
          {filtered.length === 0 && <div style={{ padding: 24, fontSize: 13, color: 'var(--fg-3)' }}>no matches.</div>}
          {filtered.map((a, i) => (
            <div key={i} onClick={() => { onJump(a.go); onClose(); }} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '11px 18px', cursor: 'pointer',
              borderTop: i === 0 ? 'none' : '1px solid var(--ink-100)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--ink-50)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
              <div style={{ width: 28, height: 28, borderRadius: 3, background: a.kind === 'action' ? 'var(--ink-900)' : 'var(--ink-50)', color: a.kind === 'action' ? 'var(--paper-50)' : 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name={a.icon} size={14}/>
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--fg-1)' }}>{a.label}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 1 }}>{a.sub}</div>
              </div>
              <span style={{ fontSize: 10, color: 'var(--fg-4)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{a.kind}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { ATTENDANCE_NAV, TWEAK_DEFAULTS, ROLE_LABEL, ModuleSidebar, ModuleTopbar, CommandPalette });
