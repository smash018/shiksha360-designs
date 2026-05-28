// ERP shell: top bar + sidebar + status bar + simple router.
// Route state shape: { mod, screen } -> { 'admissions', 'pipeline' }

const ROUTES = [
  { group: 'ACADEMIC', items: [
    { k: 'dashboard',   l: 'Dashboard',          i: 'home',           screens: [{ k: 'home', l: 'Morning briefing' }] },
    { k: 'admissions',  l: 'Admissions',         i: 'inbox', badge: 12, screens: [
      { k: 'pipeline',    l: 'Pipeline · Kanban' },
      { k: 'applications',l: 'Applications' },
      { k: 'scheduler',   l: 'Test & interview' },
      { k: 'merit',       l: 'Merit & waitlist' },
      { k: 'onboarding',  l: 'Seat & onboarding' },
    ]},
    { k: 'attendance',  l: 'Attendance',         i: 'circle-check',   screens: [
      { k: 'school',     l: 'School-wide today' },
      { k: 'staff',      l: 'Staff & substitution' },
      { k: 'leave',      l: 'Leave management' },
      { k: 'reports',    l: 'Reports' },
    ]},
    { k: 'syllabus',    l: 'Course & syllabus',  i: 'book-open',      screens: [
      { k: 'subjects',   l: 'Grade & subject config' },
      { k: 'builder',    l: 'Syllabus builder' },
      { k: 'calendar',   l: 'Academic calendar' },
      { k: 'pacing',     l: 'Pacing plan · Gantt' },
      { k: 'lessons',    l: 'Lesson plan review' },
      { k: 'health',     l: 'Syllabus health' },
    ]},
    { k: 'timetable',   l: 'Timetable',          i: 'calendar',       screens: [
      { k: 'setup',      l: 'Master data wizard' },
      { k: 'constraints',l: 'Constraints' },
      { k: 'generator',  l: 'Generator' },
      { k: 'approval',   l: 'Approval workflow' },
      { k: 'disruption', l: 'Disruption handling' },
    ]},
    { k: 'exams',       l: 'Exams & results',    i: 'graduation', badge: 3, badgeKind: 'urgent', screens: [
      { k: 'config',     l: 'Configuration' },
      { k: 'scope',      l: 'Scope mapper' },
      { k: 'schedule',   l: 'Schedule builder' },
      { k: 'hall',       l: 'Hall tickets & invigilation' },
      { k: 'marks',      l: 'Marks pipeline' },
      { k: 'reportcard', l: 'Report card generator' },
      { k: 'analytics',  l: 'Analytics' },
    ]},
  ]},
  { group: 'ADMINISTRATIVE', items: [
    { k: 'fees',        l: 'Fee management',     i: 'wallet',         screens: [
      { k: 'structure',  l: 'Fee structure' },
      { k: 'invoices',   l: 'Invoices & payments' },
      { k: 'reports',    l: 'Financial reports' },
    ]},
    { k: 'hr',          l: 'HR & payroll',       i: 'briefcase',      screens: [
      { k: 'staff',      l: 'Staff directory' },
      { k: 'payroll',    l: 'Payroll' },
    ]},
    { k: 'comm',        l: 'Communication',      i: 'megaphone',      screens: [{ k: 'broadcast', l: 'Broadcast manager' }] },
    { k: 'transfers',   l: 'Transfers',          i: 'arrow-up-right', screens: [{ k: 'tc',        l: 'TC & transfer' }] },
    { k: 'records',     l: 'Student records',    i: 'users',          screens: [{ k: 'directory', l: 'Directory' }] },
  ]},
  { group: 'SYSTEM', items: [
    { k: 'reports',     l: 'Reports',            i: 'pie',            screens: [{ k: 'index', l: 'All reports' }] },
    { k: 'settings',    l: 'Settings',           i: 'gear',           screens: [{ k: 'system',    l: 'System config' }] },
    { k: 'audit',       l: 'Audit log',          i: 'eye',            screens: [{ k: 'log',       l: 'Event log' }] },
  ]},
];

const TOTAL_SCREENS = ROUTES.reduce((a, g) => a + g.items.reduce((b, m) => b + m.screens.length, 0), 0);

const ErpTopBar = ({ onCmdK, onBell, bellOpen, notifCount = 7, onUserMenu, userMenuOpen, bellBtnRef, userBtnRef }) => (
  <header style={{
    display: 'flex', alignItems: 'center', gap: 16,
    padding: '10px 20px', background: 'var(--n0)',
    borderBottom: '1px solid var(--n200)', zIndex: 10,
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, background: 'var(--brand)', color: 'var(--n0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-display)', fontSize: 16, fontWeight: 600, borderRadius: 2, fontStyle: 'italic' }}>s</div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)', lineHeight: 1.2 }}>Modern Public School</div>
        <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>AY 2026–27 · CBSE · DELHI</div>
      </div>
    </div>

    <button onClick={onCmdK} style={{
      flex: 1, maxWidth: 480, marginLeft: 24,
      display: 'flex', alignItems: 'center', gap: 10,
      background: 'var(--n50)', border: '1px solid var(--n200)',
      padding: '6px 10px', borderRadius: 2,
      cursor: 'pointer', fontFamily: 'var(--f-body)', textAlign: 'left',
    }}>
      <Icon name="search" size={14} stroke={1.8} style={{ color: 'var(--n500)' }}/>
      <span style={{ color: 'var(--n500)', fontSize: 12, flex: 1 }}>Search students, staff, classes, actions…</span>
      <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)', background: 'var(--n100)', padding: '1px 5px', borderRadius: 2 }}>⌘K</span>
    </button>

    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
      <button ref={bellBtnRef} onClick={onBell} style={{ background: bellOpen ? 'var(--n100)' : 'transparent', border: 0, position: 'relative', padding: 6, cursor: 'pointer', color: 'var(--n700)', borderRadius: 2 }}>
        <Icon name="bell" size={16} stroke={1.8}/>
        {notifCount > 0 && (
          <span style={{ position: 'absolute', top: 2, right: 0, width: 7, height: 7, borderRadius: 999, background: 'var(--d-ic)', border: '1.5px solid var(--n0)' }}/>
        )}
      </button>
      <div style={{ width: 1, height: 20, background: 'var(--n200)' }}/>
      <button ref={userBtnRef} onClick={onUserMenu} style={{ background: userMenuOpen ? 'var(--n100)' : 'transparent', border: 0, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '4px 8px', borderRadius: 2 }}>
        <Avatar initials="MI" size={28} tone="brand"/>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>Ms. Iyer</div>
          <div style={{ fontSize: 10, color: 'var(--n500)' }}>Principal</div>
        </div>
        <Icon name="chevron-down" size={12} style={{ color: 'var(--n500)', transform: userMenuOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }}/>
      </button>
    </div>
  </header>
);

const ErpSidebar = ({ activeMod, onPick }) => (
  <aside style={{
    background: 'var(--n0)', borderRight: '1px solid var(--n200)',
    padding: '18px 0', overflow: 'auto', minHeight: 0,
  }}>
    {ROUTES.map(g => (
      <div key={g.group} style={{ marginBottom: 16 }}>
        <div style={{ padding: '0 20px 8px', fontSize: 9, color: 'var(--n400)', fontWeight: 700, letterSpacing: '0.14em' }}>{g.group}</div>
        {g.items.map(item => (
          <div key={item.k} onClick={() => onPick(item.k, item.screens[0].k)} className={`erp-sidebar-item ${item.k === activeMod ? 'active' : ''}`}>
            <Icon name={item.i} size={15} stroke={1.7}/>
            <span style={{ flex: 1 }}>{item.l}</span>
            {item.badge && (
              <span style={{
                fontSize: 10, fontWeight: 700, fontFamily: 'var(--f-mono)',
                padding: '1px 6px', borderRadius: 2,
                background: item.badgeKind === 'urgent' ? 'var(--d-ic)' : 'var(--n700)',
                color: 'var(--n0)',
              }}>{item.badge}</span>
            )}
          </div>
        ))}
      </div>
    ))}
  </aside>
);

const ErpStatusBar = () => (
  <footer style={{
    display: 'flex', alignItems: 'center', gap: 16, padding: '6px 20px',
    background: 'var(--n900)', color: 'var(--n200)',
    fontSize: 10, fontFamily: 'var(--f-mono)', letterSpacing: '0.04em',
    flexShrink: 0,
  }}>
    <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: '#8FCD89' }}/>
      24 users · live sync
    </span>
    <span style={{ color: 'var(--n400)' }}>·</span>
    <span>AY 2026–27 · TERM 1 · WEEK 5</span>
    <span style={{ color: 'var(--n400)' }}>·</span>
    <span>backup @ 8:00am · ok</span>
    <span style={{ marginLeft: 'auto' }}>shiksha360 · v3.2.1 · {TOTAL_SCREENS} screens</span>
  </footer>
);

// === Page-level layout helpers used by every screen ===
const ErpPageHeader = ({ breadcrumb, title, subtitle, actions }) => (
  <div style={{ padding: '16px 28px 14px', background: 'var(--n50)', borderBottom: '1px solid var(--n100)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--n500)', fontWeight: 500 }}>
      {breadcrumb.map((b, i) => (
        <React.Fragment key={i}>
          {i > 0 && <Icon name="chevron-right" size={11}/>}
          <span style={{ color: i === breadcrumb.length - 1 ? 'var(--n900)' : 'var(--n500)', fontWeight: i === breadcrumb.length - 1 ? 600 : 500 }}>{b}</span>
        </React.Fragment>
      ))}
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 4, gap: 24 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1 style={{ margin: 0, fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: 28, letterSpacing: '-0.015em', color: 'var(--n900)', lineHeight: 1.2 }}>{title}</h1>
        {subtitle && <div style={{ fontSize: 12, color: 'var(--n500)', marginTop: 4 }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>{actions}</div>
    </div>
  </div>
);

const ErpSubnav = ({ items, active, onPick }) => (
  <div style={{ padding: '0 28px', background: 'var(--n50)', borderBottom: '1px solid var(--n200)', display: 'flex', gap: 0 }}>
    {items.map(it => {
      const on = it.k === active;
      return (
        <div key={it.k} onClick={() => onPick(it.k)} style={{
          padding: '10px 16px', cursor: 'pointer',
          fontSize: 12, fontWeight: on ? 600 : 500,
          color: on ? 'var(--brand-tx)' : 'var(--n500)',
          borderBottom: on ? '2px solid var(--brand)' : '2px solid transparent',
          marginBottom: -1, transition: 'all 0.12s ease',
        }}>{it.l}</div>
      );
    })}
  </div>
);

// === Reusable building blocks ===
const Card = ({ title, subtitle, action, pad = 16, style = {}, children }) => (
  <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, display: 'flex', flexDirection: 'column', minHeight: 0, ...style }}>
    {(title || action) && (
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 16px 10px', borderBottom: '1px solid var(--n100)' }}>
        <div>
          {title && <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>{title}</div>}
          {subtitle && <div style={{ fontSize: 10, color: 'var(--n500)', marginTop: 2, fontFamily: 'var(--f-mono)' }}>{subtitle}</div>}
        </div>
        {action && (typeof action === 'string'
          ? <span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }}>{action}</span>
          : action)}
      </div>
    )}
    <div style={{ flex: 1, padding: pad, minHeight: 0 }}>{children}</div>
  </div>
);

const Btn = ({ children, kind = 'primary', icon, onClick, style = {}, full = false }) => {
  const map = {
    primary:   { bg: 'var(--brand)', tx: 'var(--n0)', bd: 'var(--brand-dk)' },
    secondary: { bg: 'var(--n0)', tx: 'var(--n900)', bd: 'var(--n300)' },
    ghost:     { bg: 'transparent', tx: 'var(--n700)', bd: 'var(--n200)' },
    danger:    { bg: 'var(--d-ic)', tx: 'var(--n0)', bd: 'var(--d-tx)' },
    dark:      { bg: 'var(--n900)', tx: 'var(--n0)', bd: 'var(--n800)' },
  }[kind];
  return (
    <button onClick={onClick} style={{
      background: map.bg, color: map.tx, border: `1px solid ${map.bd}`,
      padding: '5px 11px', borderRadius: 2,
      fontFamily: 'var(--f-body)', fontSize: 12, fontWeight: 600,
      cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
      width: full ? '100%' : 'auto', justifyContent: full ? 'center' : 'flex-start',
      ...style,
    }}>
      {icon && <Icon name={icon} size={12} stroke={2}/>}
      {children}
    </button>
  );
};

const Chip = ({ children, kind = 'n', icon }) => (
  <span className={`badge badge-${kind}`} style={{ fontSize: 11 }}>
    {icon && <Icon name={icon} size={11} stroke={2.4}/>}
    {children}
  </span>
);

// Filter bar pattern used in every list screen
const FilterBar = ({ filters = [], stats, right }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, marginBottom: 12 }}>
    <div style={{ display: 'flex', gap: 6 }}>
      {filters.map((c, i) => (
        <span key={i} className="badge badge-n" style={{ background: i === 0 ? 'var(--brand-lt)' : 'var(--n100)', color: i === 0 ? 'var(--brand-tx)' : 'var(--n700)', borderColor: i === 0 ? 'var(--brand)' : 'var(--n200)', cursor: 'pointer' }}>
          {c} <Icon name="chevron-down" size={10}/>
        </span>
      ))}
    </div>
    {stats && (<>
      <span style={{ width: 1, height: 16, background: 'var(--n200)' }}/>
      <span style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{stats}</span>
    </>)}
    <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>{right}</span>
  </div>
);

const StepHeader = ({ steps, active }) => (
  <div style={{ display: 'flex', alignItems: 'center', background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, padding: '14px 18px', marginBottom: 14, gap: 8 }}>
    {steps.map((s, i) => {
      const done = i < active;
      const cur = i === active;
      return (
        <React.Fragment key={i}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: !done && !cur ? 0.5 : 1 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 2,
              background: done ? 'var(--brand)' : cur ? 'var(--n0)' : 'var(--n100)',
              border: `1px solid ${done ? 'var(--brand-dk)' : cur ? 'var(--brand)' : 'var(--n200)'}`,
              color: done ? 'var(--n0)' : cur ? 'var(--brand-tx)' : 'var(--n500)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 700,
            }}>{done ? <Icon name="check" size={12} stroke={3}/> : i + 1}</div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: cur ? 'var(--n900)' : done ? 'var(--n700)' : 'var(--n500)' }}>{s.l}</div>
              {s.sub && <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{s.sub}</div>}
            </div>
          </div>
          {i < steps.length - 1 && <div style={{ flex: 1, height: 1, background: 'var(--n200)', marginInline: 4 }}/>}
        </React.Fragment>
      );
    })}
  </div>
);

// === Cmd+K palette ===
const CmdK = ({ open, onClose, onJump }) => {
  const [q, setQ] = React.useState('');
  const ref = React.useRef(null);
  React.useEffect(() => { if (open) setTimeout(() => ref.current?.focus(), 50); }, [open]);
  React.useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!open) return null;

  const groups = [
    { l: 'JUMP TO', items: [
      { i: 'home',          l: 'Morning briefing',        s: 'Principal dashboard',     go: ['dashboard','home'] },
      { i: 'inbox',         l: 'Admission pipeline',      s: '124 applications · 12 in review', go: ['admissions','pipeline'] },
      { i: 'circle-check',  l: 'Attendance · today',      s: '638/681 present',         go: ['attendance','school'] },
      { i: 'graduation',    l: 'Marks pipeline',          s: '14 subjects pending',     go: ['exams','marks'] },
      { i: 'wallet',        l: 'Defaulter list',          s: '47 overdue',              go: ['fees','invoices'] },
    ]},
    { l: 'STUDENTS', items: [
      { i: 'user', l: 'Aanya Sharma',     s: 'IX-B #1 · USI 0432187', go: ['attendance','school'] },
      { i: 'user', l: 'Aryan Kapoor',     s: 'X-A #18 · chronic absentee', go: ['attendance','reports'] },
      { i: 'user', l: 'Diya Nair',        s: 'IX-B #4 · absent today',     go: ['attendance','school'] },
    ]},
    { l: 'STAFF', items: [
      { i: 'briefcase', l: 'Ms. Iyer',        s: 'Principal · Physics',  go: ['hr','staff'] },
      { i: 'briefcase', l: 'Mr. Rao',         s: 'Mathematics · HoD',    go: ['hr','staff'] },
      { i: 'briefcase', l: 'Mrs. D\u2019Souza', s: 'English · on leave',   go: ['attendance','staff'] },
    ]},
    { l: 'QUICK ACTIONS', items: [
      { i: 'plus',   l: 'New application',     s: '⌘N', go: ['admissions','pipeline'] },
      { i: 'send',   l: 'Broadcast circular',  s: 'compose new',           go: ['comm','broadcast'] },
      { i: 'lock',   l: 'Lock marks · Class X', s: 'Term-1 · Mathematics',  go: ['exams','marks'] },
      { i: 'eye',    l: 'View fee defaulters', s: 'Term-2 outstanding',    go: ['fees','invoices'] },
    ]},
  ];

  const filtered = groups.map(g => ({
    ...g, items: g.items.filter(it =>
      it.l.toLowerCase().includes(q.toLowerCase()) ||
      it.s.toLowerCase().includes(q.toLowerCase())),
  })).filter(g => g.items.length > 0);

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(26,21,18,0.36)', zIndex: 200,
      display: 'flex', justifyContent: 'center', paddingTop: '8vh',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--n0)', width: 620, maxWidth: '92%',
        borderRadius: 2, border: '1px solid var(--n300)', overflow: 'hidden',
        boxShadow: '0 18px 48px rgba(26,21,18,0.18)', display: 'flex', flexDirection: 'column',
        maxHeight: '72vh',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', borderBottom: '1px solid var(--n100)' }}>
          <Icon name="search" size={16} stroke={1.8} style={{ color: 'var(--n500)' }}/>
          <input ref={ref} value={q} onChange={e => setQ(e.target.value)} placeholder="search students, staff, classes, actions…"
            style={{ flex: 1, border: 'none', outline: 'none', fontFamily: 'var(--f-body)', fontSize: 14, background: 'transparent', color: 'var(--n900)' }}/>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)', background: 'var(--n100)', padding: '2px 6px', borderRadius: 2 }}>esc</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>
          {filtered.length === 0 && <div style={{ padding: 32, textAlign: 'center', color: 'var(--n500)', fontSize: 13 }}>no matches.</div>}
          {filtered.map(g => (
            <div key={g.l}>
              <div style={{ padding: '8px 18px 4px', fontSize: 9, color: 'var(--n400)', fontWeight: 700, letterSpacing: '0.14em', background: 'var(--n50)' }}>{g.l}</div>
              {g.items.map((it, i) => (
                <div key={i} onClick={() => { onJump(...it.go); onClose(); }} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px', cursor: 'pointer',
                  borderTop: '1px solid var(--n100)',
                }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--n50)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: 26, height: 26, borderRadius: 2, background: 'var(--n100)', color: 'var(--n700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon name={it.i} size={13} stroke={1.8}/>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>{it.l}</div>
                    <div style={{ fontSize: 11, color: 'var(--n500)', marginTop: 1 }}>{it.s}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ padding: '8px 18px', borderTop: '1px solid var(--n100)', display: 'flex', gap: 16, fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>
          <span><span style={{ background: 'var(--n100)', padding: '1px 4px', borderRadius: 2 }}>↑</span> <span style={{ background: 'var(--n100)', padding: '1px 4px', borderRadius: 2 }}>↓</span> navigate</span>
          <span><span style={{ background: 'var(--n100)', padding: '1px 4px', borderRadius: 2 }}>↵</span> open</span>
          <span style={{ marginLeft: 'auto' }}>{filtered.reduce((a, g) => a + g.items.length, 0)} results</span>
        </div>
      </div>
    </div>
  );
};

// === Generic Popover — anchors to a button via ref, click-away closes ===
const Popover = ({ open, anchorRef, onClose, width = 360, align = 'right', children }) => {
  const popRef = React.useRef(null);
  const [pos, setPos] = React.useState({ top: 0, left: 0 });

  React.useLayoutEffect(() => {
    if (!open || !anchorRef?.current) return;
    const r = anchorRef.current.getBoundingClientRect();
    const top = r.bottom + 8;
    const left = align === 'right' ? r.right - width : r.left;
    setPos({ top, left: Math.max(8, left) });
  }, [open, anchorRef, width, align]);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (popRef.current?.contains(e.target)) return;
      if (anchorRef?.current?.contains(e.target)) return;
      onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;
  return (
    <div ref={popRef} style={{
      position: 'fixed', top: pos.top, left: pos.left, width, zIndex: 150,
      background: 'var(--n0)', border: '1px solid var(--n300)', borderRadius: 3,
      boxShadow: '0 14px 36px rgba(26,21,18,0.14), 0 2px 6px rgba(26,21,18,0.08)',
      overflow: 'hidden', maxHeight: '70vh', display: 'flex', flexDirection: 'column',
      animation: 'popIn 0.12s ease-out',
    }}>
      <style>{`@keyframes popIn { from { opacity: 0; transform: translateY(-4px) } to { opacity: 1; transform: translateY(0) } }`}</style>
      {children}
    </div>
  );
};

// === User profile menu ===
const UserMenu = ({ open, anchorRef, onClose, onJump }) => (
  <Popover open={open} anchorRef={anchorRef} onClose={onClose} width={260}>
    <div style={{ padding: '14px 16px 12px', borderBottom: '1px solid var(--n100)', display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar initials="MI" size={40} tone="brand"/>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>Ms. Kavita Iyer</div>
        <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>PRINCIPAL · EMP-014</div>
      </div>
    </div>
    <div style={{ padding: 4 }}>
      {[
        { i: 'user',      l: 'My profile',          go: ['hr','staff'] },
        { i: 'briefcase', l: 'My classes & subjects', go: ['syllabus','subjects'] },
        { i: 'bell',      l: 'Notification preferences', go: ['settings','system'] },
        { i: 'gear',      l: 'School settings',      go: ['settings','system'] },
      ].map((it, i) => (
        <div key={i} onClick={() => { onJump(...it.go); onClose(); }} style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
          fontSize: 12, color: 'var(--n800)', cursor: 'pointer', borderRadius: 2,
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'var(--n50)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Icon name={it.i} size={13} stroke={1.8} style={{ color: 'var(--n500)' }}/>
          <span style={{ flex: 1 }}>{it.l}</span>
          <Icon name="chevron-right" size={11} style={{ color: 'var(--n400)' }}/>
        </div>
      ))}
    </div>
    <div style={{ borderTop: '1px solid var(--n100)', padding: 4 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', fontSize: 12, color: 'var(--d-tx)', cursor: 'pointer', borderRadius: 2 }}
        onMouseEnter={e => e.currentTarget.style.background = 'var(--d-bg)'}
        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
        <Icon name="arrow-up-right" size={13} stroke={1.8}/>
        <span>Sign out</span>
      </div>
    </div>
  </Popover>
);

// === Notification dropdown ===
const NotifDropdown = ({ open, anchorRef, onClose, onJump }) => {
  const groups = [
    { l: 'ATTENDANCE', items: [
      { i: 'alert-triangle', kind: 'd', t: '3 students absent without leave', s: 'IX-B, X-A · escalation pending', w: '8m ago', go: ['attendance','school'] },
      { i: 'hourglass', kind: 'w', t: 'XI-Com period 2 unmarked', s: 'Mr. Verma offline · auto-nudged', w: '22m ago', go: ['attendance','school'] },
    ]},
    { l: 'EXAMS', items: [
      { i: 'clock', kind: 'w', t: 'Class X marks · 14 subjects pending', s: 'deadline in 4 days', w: '1h ago', go: ['exams','marks'] },
      { i: 'check-check', kind: 's', t: 'Class VIII Sanskrit marks locked', s: 'by Mr. Sharma · sealed', w: '3h ago', go: ['exams','marks'] },
    ]},
    { l: 'ADMISSIONS', items: [
      { i: 'inbox', kind: 'i', t: '18 new applications in the last 24h', s: 'AY 2026–27 · primarily Grade 6', w: '5h ago', go: ['admissions','pipeline'] },
    ]},
    { l: 'FEES', items: [
      { i: 'wallet', kind: 's', t: '₹4.2 L collected yesterday', s: '68% of daily target', w: '1d ago', go: ['fees','reports'] },
      { i: 'flag', kind: 'd', t: '47 students overdue · ₹8.6 L', s: '12 crossed 60 days', w: 'today', go: ['fees','invoices'] },
    ]},
  ];
  return (
    <Popover open={open} anchorRef={anchorRef} onClose={onClose} width={400}>
      <div style={{ padding: '14px 16px 12px', borderBottom: '1px solid var(--n100)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>Notifications</div>
          <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 2 }}>7 unread · last sync 8:42 am</div>
        </div>
        <span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }}>mark all read</span>
      </div>
      <div style={{ overflow: 'auto', flex: 1 }}>
        {groups.map(g => (
          <div key={g.l}>
            <div style={{ padding: '8px 16px 4px', fontSize: 9, color: 'var(--n400)', fontWeight: 700, letterSpacing: '0.14em', background: 'var(--n50)', borderBottom: '1px solid var(--n100)' }}>{g.l}</div>
            {g.items.map((it, i) => (
              <div key={i} onClick={() => { onJump(...it.go); onClose(); }} style={{ display: 'flex', gap: 10, padding: '10px 16px', cursor: 'pointer', borderBottom: '1px solid var(--n100)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--n50)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div style={{ width: 26, height: 26, borderRadius: 2, background: `var(--${it.kind}-bg)`, color: `var(--${it.kind}-ic)`, border: `0.5px solid var(--${it.kind}-bd)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name={it.i} size={12} stroke={2}/>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, color: 'var(--n900)', fontWeight: 500, lineHeight: 1.4 }}>{it.t}</div>
                  <div style={{ fontSize: 10, color: 'var(--n500)', marginTop: 2, fontFamily: 'var(--f-mono)' }}>{it.s} · {it.w}</div>
                </div>
                <Icon name="chevron-right" size={11} style={{ color: 'var(--n400)', alignSelf: 'center', flexShrink: 0 }}/>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ padding: '8px 16px', borderTop: '1px solid var(--n100)', background: 'var(--n50)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>10 in total</span>
        <span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }}>view all →</span>
      </div>
    </Popover>
  );
};

// === Slide-out detail panel ===
const SlideOver = ({ open, onClose, title, subtitle, children }) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(26,21,18,0.28)', zIndex: 80 }}>
      <div onClick={e => e.stopPropagation()} style={{
        position: 'absolute', top: 0, right: 0, bottom: 0, width: 440,
        background: 'var(--n0)', borderLeft: '1px solid var(--n300)',
        boxShadow: '-12px 0 32px rgba(26,21,18,0.12)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--n200)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 400, color: 'var(--n900)', lineHeight: 1.2 }}>{title}</div>
            {subtitle && <div style={{ fontSize: 11, color: 'var(--n500)', marginTop: 2, fontFamily: 'var(--f-mono)' }}>{subtitle}</div>}
          </div>
          <button onClick={onClose} style={{ border: 0, background: 'var(--n100)', padding: 4, borderRadius: 2, cursor: 'pointer' }}>
            <Icon name="x" size={14} stroke={2}/>
          </button>
        </div>
        <div style={{ flex: 1, overflow: 'auto' }}>{children}</div>
      </div>
    </div>
  );
};

Object.assign(window, {
  ROUTES, TOTAL_SCREENS,
  ErpTopBar, ErpSidebar, ErpStatusBar, ErpPageHeader, ErpSubnav,
  Card, Btn, Chip, FilterBar, StepHeader, CmdK, NotifDropdown, UserMenu, Popover, SlideOver,
});
