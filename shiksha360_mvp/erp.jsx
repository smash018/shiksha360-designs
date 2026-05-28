// =================================================================
// SCHOOL ERP — Desktop 1440, 2px radius, dense Bloomberg-meets-Scandinavian
// Screens: E1 Principal Dashboard · E9 Attendance Dashboard · E4 Admission Pipeline
// =================================================================

// ----- Shell: top bar + sidebar + status bar -----
const ErpShell = ({ active, title, breadcrumb, children }) => (
  <div className="surface-erp" style={{ background: 'var(--n50)', minHeight: '100%', display: 'flex', flexDirection: 'column', fontFamily: 'var(--f-body)' }}>
    <ErpTopBar/>
    <div style={{ display: 'grid', gridTemplateColumns: '224px 1fr', flex: 1, minHeight: 0 }}>
      <ErpSidebar active={active}/>
      <main style={{ minWidth: 0, background: 'var(--n50)', overflow: 'hidden' }}>
        <ErpCrumb title={title} breadcrumb={breadcrumb}/>
        <div style={{ padding: '20px 28px 32px' }}>
          {children}
        </div>
      </main>
    </div>
    <ErpStatusBar/>
  </div>
);

const ErpTopBar = () => (
  <header style={{
    display: 'flex', alignItems: 'center', gap: 16,
    padding: '10px 20px', background: 'var(--n0)',
    borderBottom: '1px solid var(--n200)',
  }}>
    {/* Logo / school */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, background: 'var(--brand)', color: 'var(--n0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-display)', fontSize: 16, fontWeight: 600, borderRadius: 2 }}>S</div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)', lineHeight: 1.2 }}>Modern Public School</div>
        <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>AY 2026–27 · CBSE</div>
      </div>
    </div>

    {/* Search */}
    <div style={{ flex: 1, maxWidth: 420, marginLeft: 24, position: 'relative' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'var(--n50)', border: '1px solid var(--n200)',
        padding: '6px 10px', borderRadius: 2,
      }}>
        <Icon name="search" size={14} stroke={1.8} style={{ color: 'var(--n500)' }}/>
        <span style={{ color: 'var(--n500)', fontSize: 12, flex: 1 }}>Search students, staff, classes…</span>
        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)', background: 'var(--n100)', padding: '1px 5px', borderRadius: 2 }}>⌘K</span>
      </div>
    </div>

    {/* Right cluster */}
    <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
      <button style={{ background: 'transparent', border: 0, position: 'relative', padding: 6, cursor: 'pointer', color: 'var(--n700)' }}>
        <Icon name="bell" size={16} stroke={1.8}/>
        <span style={{ position: 'absolute', top: 2, right: 0, width: 7, height: 7, borderRadius: 999, background: 'var(--d-ic)', border: '1.5px solid var(--n0)' }}/>
      </button>
      <div style={{ width: 1, height: 20, background: 'var(--n200)' }}/>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar initials="MI" size={28} tone="brand"/>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>Ms. Iyer</div>
          <div style={{ fontSize: 10, color: 'var(--n500)' }}>Principal</div>
        </div>
        <Icon name="chevron-down" size={12} style={{ color: 'var(--n500)' }}/>
      </div>
    </div>
  </header>
);

const NAV_GROUPS = [
  { label: 'ACADEMIC', items: [
    { k: 'dashboard',   l: 'Dashboard',       i: 'home' },
    { k: 'admissions',  l: 'Admissions',      i: 'inbox', badge: 12 },
    { k: 'attendance',  l: 'Attendance',      i: 'circle-check' },
    { k: 'syllabus',    l: 'Course & syllabus', i: 'book-open' },
    { k: 'timetable',   l: 'Timetable',       i: 'calendar' },
    { k: 'exams',       l: 'Exams & results', i: 'graduation', badge: 3, badgeKind: 'urgent' },
  ]},
  { label: 'ADMINISTRATIVE', items: [
    { k: 'fees',        l: 'Fee management',  i: 'wallet' },
    { k: 'hr',          l: 'HR & payroll',    i: 'briefcase' },
    { k: 'comm',        l: 'Communication',   i: 'megaphone' },
    { k: 'transfers',   l: 'Transfers',       i: 'arrow-up-right' },
    { k: 'records',     l: 'Student records', i: 'users' },
  ]},
  { label: 'SYSTEM', items: [
    { k: 'reports',     l: 'Reports',         i: 'pie' },
    { k: 'settings',    l: 'Settings',        i: 'gear' },
  ]},
];

const ErpSidebar = ({ active }) => (
  <aside style={{
    background: 'var(--n0)', borderRight: '1px solid var(--n200)',
    padding: '20px 0', overflow: 'auto',
  }}>
    {NAV_GROUPS.map((g, gi) => (
      <div key={g.label} style={{ marginBottom: 18 }}>
        <div style={{ padding: '0 20px 8px', fontSize: 9, color: 'var(--n400)', fontWeight: 700, letterSpacing: '0.12em' }}>{g.label}</div>
        {g.items.map(item => (
          <div key={item.k} className={`erp-sidebar-item ${item.k === active ? 'active' : ''}`}>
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

const ErpCrumb = ({ title, breadcrumb }) => (
  <div style={{ padding: '16px 28px 12px', background: 'var(--n50)', borderBottom: '1px solid var(--n100)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--n500)', fontWeight: 500 }}>
      {breadcrumb.map((b, i) => (
        <React.Fragment key={i}>
          {i > 0 && <Icon name="chevron-right" size={11}/>}
          <span style={{ color: i === breadcrumb.length - 1 ? 'var(--n900)' : 'var(--n500)', fontWeight: i === breadcrumb.length - 1 ? 600 : 500 }}>{b}</span>
        </React.Fragment>
      ))}
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 4 }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--f-display)', fontWeight: 400, fontSize: 28, letterSpacing: '-0.015em', color: 'var(--n900)' }}>{title}</h1>
      <div style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>WED · 28 MAY 2026 · 8:42 AM IST</div>
    </div>
  </div>
);

const ErpStatusBar = () => (
  <footer style={{
    display: 'flex', alignItems: 'center', gap: 16, padding: '6px 20px',
    background: 'var(--n900)', color: 'var(--n200)',
    fontSize: 10, fontFamily: 'var(--f-mono)', letterSpacing: '0.04em',
  }}>
    <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: '#8FCD89' }}/>
      24 users · live sync
    </span>
    <span style={{ color: 'var(--n400)' }}>·</span>
    <span>AY 2026–27 · TERM 1 · WEEK 5</span>
    <span style={{ color: 'var(--n400)' }}>·</span>
    <span>backup @ 8:00am · ok</span>
    <span style={{ marginLeft: 'auto' }}>shiksha360 · v3.2.1</span>
  </footer>
);

// =================================================================
// E1 — Principal Dashboard
// =================================================================
const ErpPrincipal = () => (
  <ErpShell active="dashboard" title="Good morning, Ms. Iyer." breadcrumb={['Home', 'Dashboard']}>
    {/* 5 headline metric tiles */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 20 }}>
      <Metric
        eyebrow="TODAY'S ATTENDANCE"
        big="94" unit="%" delta="+2 vs avg"
        deltaKind="s"
        chart={<Spark data={[91,94,93,95,96,93,94,96,95,93,96,97,95,94]} w={140} h={28} color="var(--brand)"/>}
      />
      <Metric
        eyebrow="UNCOVERED PERIODS"
        big="2" unit="" delta="needs assignment"
        deltaKind="d" icon="alert-triangle"
      />
      <Metric
        eyebrow="MARKS PENDING"
        big="14" unit="subj." delta="of 96 · 6 teachers"
        deltaKind="w" icon="clock"
      />
      <Metric
        eyebrow="FEES YESTERDAY"
        big="₹4.2" unit="L" delta="68% of daily target"
        deltaKind="w"
        chart={<MiniBars data={[2.1,2.8,3.4,4.1,3.8,3.5,2.9,4.7,5.1,3.8,4.0,4.2]} w={140} h={28}/>}
      />
      <Metric
        eyebrow="ESCALATIONS"
        big="3" unit="" delta="2 attendance · 1 fees"
        deltaKind="d" icon="flag"
      />
    </div>

    {/* 2x2 widgets */}
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gridTemplateRows: '1fr 1fr', gap: 12, height: 460 }}>
      <ErpCard title="Attendance heatmap by grade" subtitle="period-wise · all classes · today">
        <AttHeatmap/>
      </ErpCard>

      <ErpCard title="Syllabus completion" subtitle="this term · % covered by subject">
        <SyllabusBars/>
      </ErpCard>

      <ErpCard title="Admission pipeline" subtitle="124 applications · AY 26-27" action="view kanban →">
        <PipelineMini/>
      </ErpCard>

      <ErpCard title="Next 7 days" subtitle="exams · PTMs · holidays" action="open calendar →">
        <UpcomingList/>
      </ErpCard>
    </div>
  </ErpShell>
);

const Metric = ({ eyebrow, big, unit, delta, deltaKind, chart, icon }) => {
  const tx = `var(--${deltaKind || 'n'}-tx)`;
  const ic = `var(--${deltaKind || 'n'}-ic)`;
  return (
    <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, padding: '14px 14px 12px' }}>
      <div style={{ fontSize: 9, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.12em' }}>{eyebrow}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 8 }}>
        <span style={{ fontFamily: 'var(--f-display)', fontSize: 34, fontWeight: 400, color: 'var(--n900)', letterSpacing: '-0.02em', lineHeight: 1 }}>{big}</span>
        {unit && <span style={{ fontSize: 14, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{unit}</span>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 10, gap: 8 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, color: tx, fontWeight: 600 }}>
          {icon && <Icon name={icon} size={11} stroke={2} style={{ color: ic }}/>}
          {delta}
        </span>
        {chart}
      </div>
    </div>
  );
};

const ErpCard = ({ title, subtitle, action, children }) => (
  <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '12px 16px 10px', borderBottom: '1px solid var(--n100)' }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 10, color: 'var(--n500)', marginTop: 2, fontFamily: 'var(--f-mono)' }}>{subtitle}</div>}
      </div>
      {action && <span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }}>{action}</span>}
    </div>
    <div style={{ flex: 1, padding: 16, minHeight: 0, overflow: 'hidden' }}>{children}</div>
  </div>
);

// ----- Heatmap mini -----
const AttHeatmap = () => {
  const grades = ['VI', 'VII', 'VIII', 'IX', 'X', 'XI-Sci', 'XI-Com', 'XI-Hum'];
  // 8 grades × 6 periods, values 70-100
  const cells = grades.map((g, gi) => Array.from({ length: 6 }, (_, p) => {
    const seed = (gi * 7 + p * 3) % 30;
    return 100 - seed - (p === 5 ? 5 : 0); // last period dips
  }));
  const cellColor = (v) => {
    if (v >= 95) return 'var(--brand)';
    if (v >= 90) return '#7B9D74';
    if (v >= 85) return '#B5C9B0';
    if (v >= 80) return 'var(--w-bd)';
    if (v >= 75) return 'var(--w-ic)';
    return 'var(--d-ic)';
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, height: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(6, 1fr)', gap: 4, fontSize: 9, color: 'var(--n500)', fontWeight: 600, letterSpacing: '0.08em', fontFamily: 'var(--f-mono)' }}>
        <span></span>
        {['P1','P2','P3','P4','P5','P6'].map(p => <span key={p} style={{ textAlign: 'center' }}>{p}</span>)}
      </div>
      {grades.map((g, gi) => (
        <div key={g} style={{ display: 'grid', gridTemplateColumns: '60px repeat(6, 1fr)', gap: 4, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--n700)', fontWeight: 600 }}>{g}</span>
          {cells[gi].map((v, ci) => (
            <div key={ci} style={{
              height: 28, background: cellColor(v),
              borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--f-mono)', fontSize: 10, fontWeight: 600,
              color: v >= 85 ? 'var(--n0)' : 'var(--n900)',
            }}>{v}</div>
          ))}
        </div>
      ))}
      <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10, color: 'var(--n500)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ display: 'inline-flex', gap: 2 }}>
            {['var(--d-ic)','var(--w-ic)','var(--w-bd)','#B5C9B0','#7B9D74','var(--brand)'].map((c,i) => (
              <span key={i} style={{ width: 12, height: 8, background: c, borderRadius: 1 }}/>
            ))}
          </span>
          70% → 100%
        </span>
        <span style={{ fontFamily: 'var(--f-mono)' }}>2 cells below threshold</span>
      </div>
    </div>
  );
};

const SyllabusBars = () => {
  const subjects = [
    { s: 'Mathematics', v: 78, target: 75 },
    { s: 'Science',     v: 72, target: 75 },
    { s: 'English',     v: 81, target: 75 },
    { s: 'Hindi',       v: 74, target: 75 },
    { s: 'Social',      v: 68, target: 75 },
    { s: 'Sanskrit',    v: 82, target: 75 },
    { s: 'Comp. Sci.',  v: 65, target: 75 },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
      {subjects.map(s => {
        const ahead = s.v >= s.target;
        return (
          <div key={s.s}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
              <span style={{ color: 'var(--n700)', fontWeight: 500 }}>{s.s}</span>
              <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 600, color: ahead ? 'var(--s-tx)' : 'var(--w-tx)' }}>{s.v}%</span>
            </div>
            <div style={{ position: 'relative', height: 5, background: 'var(--n100)', borderRadius: 2 }}>
              <div style={{ position: 'absolute', left: `${s.target}%`, top: -2, bottom: -2, width: 1, background: 'var(--n500)' }}/>
              <div style={{ height: '100%', width: `${s.v}%`, background: ahead ? 'var(--brand)' : 'var(--w-ic)', borderRadius: 2 }}/>
            </div>
          </div>
        );
      })}
      <div style={{ fontSize: 10, color: 'var(--n500)', marginTop: 4, fontFamily: 'var(--f-mono)', display: 'inline-flex', gap: 4, alignItems: 'center' }}>
        <span style={{ width: 1, height: 8, background: 'var(--n500)' }}/> target · 75% by week 5
      </div>
    </div>
  );
};

const PipelineMini = () => {
  const stages = [
    { l: 'Applied',     n: 32 },
    { l: 'Review',      n: 24, hot: true },
    { l: 'Shortlist',   n: 18 },
    { l: 'Test',        n: 14 },
    { l: 'Offer',       n: 22 },
    { l: 'Confirmed',   n: 14 },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
      {stages.map(s => (
        <div key={s.l} style={{ background: 'var(--n50)', border: `1px solid ${s.hot ? 'var(--w-bd)' : 'var(--n200)'}`, borderRadius: 2, padding: '10px 8px' }}>
          <div style={{ fontSize: 9, color: 'var(--n500)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{s.l}</div>
          <div style={{ fontFamily: 'var(--f-mono)', fontSize: 18, fontWeight: 600, color: s.hot ? 'var(--w-tx)' : 'var(--n900)', marginTop: 4 }}>{s.n}</div>
        </div>
      ))}
    </div>
  );
};

const UpcomingList = () => {
  const items = [
    { d: '28', m: 'MAY', l: 'Maths unit test · IX-B',   sub: 'P3 · room 204',        k: 'i' },
    { d: '30', m: 'MAY', l: 'PTM · Class X',            sub: 'sat · 9am–12pm',       k: 'brand' },
    { d: '02', m: 'JUN', l: 'Holiday · Eid-ul-Fitr',    sub: 'school closed',        k: 'n' },
    { d: '03', m: 'JUN', l: 'Marks deadline · X term-1',sub: '14 subjects pending',  k: 'd' },
    { d: '05', m: 'JUN', l: 'Annual day rehearsal',     sub: 'P4–P6 · auditorium',   k: 'n' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((it, i) => {
        const c = { i: ['var(--i-bg)','var(--i-tx)'], brand: ['var(--brand-lt)','var(--brand-tx)'], d: ['var(--d-bg)','var(--d-tx)'], n: ['var(--n100)','var(--n700)'] }[it.k];
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0', borderBottom: i < items.length - 1 ? '1px dashed var(--n100)' : 'none' }}>
            <div style={{ width: 38, textAlign: 'center', background: c[0], padding: '4px 0', borderRadius: 2 }}>
              <div style={{ fontFamily: 'var(--f-mono)', fontSize: 13, fontWeight: 600, color: c[1], lineHeight: 1 }}>{it.d}</div>
              <div style={{ fontSize: 8, fontWeight: 700, color: c[1], opacity: 0.7, letterSpacing: '0.08em', marginTop: 2 }}>{it.m}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{it.l}</div>
              <div style={{ fontSize: 10, color: 'var(--n500)' }}>{it.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// =================================================================
// E9 — Attendance Dashboard (school-wide today)
// =================================================================
const ErpAttendance = () => {
  const grades = [
    { g: 'VI',    sec: ['A','B','C'], present: 118, total: 124, marked: 3, total_sec: 3, chronic: 2 },
    { g: 'VII',   sec: ['A','B','C'], present: 122, total: 130, marked: 3, total_sec: 3, chronic: 1 },
    { g: 'VIII',  sec: ['A','B'],     present:  76, total:  82, marked: 2, total_sec: 2, chronic: 0 },
    { g: 'IX',    sec: ['A','B','C'], present:  92, total:  99, marked: 3, total_sec: 3, chronic: 3 },
    { g: 'X',     sec: ['A','B'],     present:  76, total:  82, marked: 2, total_sec: 2, chronic: 2 },
    { g: 'XI Sci',sec: ['A','B'],     present:  62, total:  68, marked: 1, total_sec: 2, chronic: 1 },
    { g: 'XI Com',sec: ['A'],         present:  28, total:  30, marked: 0, total_sec: 1, chronic: 1 },
    { g: 'XII Sci',sec: ['A','B'],    present:  64, total:  66, marked: 2, total_sec: 2, chronic: 0 },
  ];
  const chronic = [
    { n: 'Aryan Kapoor',  c: 'X-A',     pct: 62, days: 14, trend: 'down' },
    { n: 'Diya Nair',     c: 'IX-B',    pct: 71, days: 11, trend: 'down' },
    { n: 'Vivaan Sethi',  c: 'XI-Hum',  pct: 64, days: 18, trend: 'down' },
    { n: 'Aditi Bhatt',   c: 'X-B',     pct: 68, days: 13, trend: 'down' },
    { n: 'Saanvi Singh',  c: 'IX-B',    pct: 73, days: 9,  trend: 'down' },
    { n: 'Pooja Mathur',  c: 'XI-Sci',  pct: 74, days: 7,  trend: 'flat' },
  ];

  return (
    <ErpShell active="attendance" title="Attendance — today" breadcrumb={['Home', 'Attendance', 'Today']}>
      {/* Headline 4 metric tiles */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 16 }}>
        <Metric eyebrow="STUDENTS PRESENT" big="638" unit="/ 681" delta="93.7% · +1.2 vs yest" deltaKind="s"/>
        <Metric eyebrow="ABSENT · UNSCHEDULED" big="11" unit="" delta="3 escalated" deltaKind="d" icon="alert-triangle"/>
        <Metric eyebrow="LATE ARRIVALS" big="6" unit="" delta="after 7:45am" deltaKind="w" icon="clock"/>
        <Metric eyebrow="UNMARKED CLASSES" big="3" unit="/ 18" delta="XI-Com · XI-Sci-B" deltaKind="w" icon="hourglass"/>
      </div>

      {/* Two columns — main table + chronic */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <ErpCard title="By grade · today" subtitle="drill into any row · marked status reflects period 1">
          <table className="tbl" style={{ marginTop: -8 }}>
            <thead>
              <tr>
                <th>Grade</th>
                <th>Sections</th>
                <th style={{ textAlign: 'right' }}>Present / Total</th>
                <th style={{ textAlign: 'right' }}>%</th>
                <th>Marked</th>
                <th>Chronic</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {grades.map(g => {
                const pct = (g.present / g.total) * 100;
                const tone = pct >= 92 ? 's' : pct >= 85 ? 'w' : 'd';
                const fullyMarked = g.marked === g.total_sec;
                return (
                  <tr key={g.g}>
                    <td style={{ fontWeight: 600, color: 'var(--n900)' }}>{g.g}</td>
                    <td style={{ color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{g.sec.join(' · ')}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>{g.present}<span style={{ color: 'var(--n400)' }}>/{g.total}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <span className={`badge badge-${tone}`} style={{ fontFamily: 'var(--f-mono)' }}>{pct.toFixed(1)}%</span>
                    </td>
                    <td>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ position: 'relative', width: 60, height: 4, background: 'var(--n100)', borderRadius: 2 }}>
                          <div style={{ position: 'absolute', height: '100%', width: `${(g.marked/g.total_sec)*100}%`, background: fullyMarked ? 'var(--s-ic)' : 'var(--w-ic)', borderRadius: 2 }}/>
                        </div>
                        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n600)' }}>{g.marked}/{g.total_sec}</span>
                      </div>
                    </td>
                    <td>
                      {g.chronic > 0 ? <Status kind="absent" label={`${g.chronic} students`} size={10}/> : <span style={{ color: 'var(--n400)', fontSize: 11 }}>—</span>}
                    </td>
                    <td style={{ textAlign: 'right' }}><Icon name="chevron-right" size={13} style={{ color: 'var(--n400)' }}/></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ErpCard>

        <ErpCard title="Chronic absentees" subtitle="below 75% this term" action="trigger remedial →">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {chronic.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: i < 2 ? 'var(--d-bg)' : 'var(--n50)', borderRadius: 2, border: `0.5px solid ${i < 2 ? 'var(--d-bd)' : 'var(--n200)'}` }}>
                <Avatar initials={s.n.split(' ').map(w => w[0]).join('')} size={28} tone={i < 2 ? 'd' : 'n'}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{s.n}</div>
                  <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{s.c} · {s.days}d absent · 30d</div>
                </div>
                <div style={{ fontFamily: 'var(--f-mono)', fontSize: 14, fontWeight: 600, color: s.pct < 70 ? 'var(--d-tx)' : 'var(--w-tx)' }}>{s.pct}%</div>
              </div>
            ))}
          </div>
        </ErpCard>
      </div>

      {/* Substitution + leave dashboard */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
        <ErpCard title="Substitution manager" subtitle="uncovered periods today" action="see all →">
          <table className="tbl">
            <thead>
              <tr><th>Period</th><th>Class</th><th>Absent</th><th>Suggested sub</th><th>Status</th></tr>
            </thead>
            <tbody>
              {[
                { p: 'P2', c: 'IX-A',   abs: 'Mrs. D\u2019Souza', sub: 'Ms. Pillai',  match: 92, st: 'assigned' },
                { p: 'P3', c: 'X-B',    abs: 'Mr. Verma',         sub: 'Mr. Rao',     match: 65, st: 'pending' },
                { p: 'P4', c: 'XI-Com', abs: 'Mrs. D\u2019Souza', sub: '— pick —',    match: 0,  st: 'open' },
                { p: 'P5', c: 'VII-B',  abs: 'Mr. Khanna',        sub: 'Ms. Banerjee',match: 78, st: 'assigned' },
              ].map((r, i) => (
                <tr key={i}>
                  <td><span style={{ fontFamily: 'var(--f-mono)', fontWeight: 600, fontSize: 11, background: 'var(--n900)', color: 'var(--n0)', padding: '1px 6px', borderRadius: 2 }}>{r.p}</span></td>
                  <td style={{ fontWeight: 600 }}>{r.c}</td>
                  <td style={{ color: 'var(--n600)' }}>{r.abs}</td>
                  <td>
                    {r.match > 0 ? (
                      <span>{r.sub} <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: r.match >= 80 ? 'var(--s-tx)' : 'var(--w-tx)', fontWeight: 600, marginLeft: 4 }}>{r.match}% match</span></span>
                    ) : <span style={{ color: 'var(--n400)' }}>{r.sub}</span>}
                  </td>
                  <td>
                    {r.st === 'assigned' && <Status kind="approved" label="assigned"/>}
                    {r.st === 'pending'  && <Status kind="pending"  label="awaiting"/>}
                    {r.st === 'open'     && <Status kind="absent"   label="uncovered"/>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ErpCard>

        <ErpCard title="Leave queue" subtitle="pending approval" action="open queue →">
          <table className="tbl">
            <thead><tr><th>Who</th><th>Dates</th><th>Type</th><th>Filed</th><th>Action</th></tr></thead>
            <tbody>
              {[
                { who: 'Rohan Joshi',     role: 's', cls: 'IX-B',  dt: '13–15 May',   type: 'planned', filed: '2h ago' },
                { who: 'Ananya Krishnan', role: 's', cls: 'IX-B',  dt: '21–23 May',   type: 'sick',    filed: '1d ago' },
                { who: 'Mr. Khanna',      role: 't', cls: 'P.E.',  dt: '16 May',      type: 'personal',filed: '4h ago' },
              ].map((r, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{r.who}</div>
                    <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{r.role === 's' ? 'student' : 'staff'} · {r.cls}</div>
                  </td>
                  <td style={{ fontFamily: 'var(--f-mono)' }}>{r.dt}</td>
                  <td><span className={`badge badge-n`}>{r.type}</span></td>
                  <td style={{ color: 'var(--n500)' }}>{r.filed}</td>
                  <td><div style={{ display: 'flex', gap: 4 }}>
                    <button style={erpBtnSm}>approve</button>
                    <button style={{...erpBtnSm, background: 'transparent', color: 'var(--n600)', borderColor: 'var(--n300)'}}>reject</button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </ErpCard>
      </div>
    </ErpShell>
  );
};

const erpBtnSm = {
  background: 'var(--brand)', color: 'var(--n0)', border: '1px solid var(--brand-dk)',
  padding: '3px 8px', borderRadius: 2, fontSize: 11, fontWeight: 600,
  fontFamily: 'var(--f-body)', cursor: 'pointer',
};

// =================================================================
// E4 — Admission Pipeline (Kanban)
// =================================================================
const ErpAdmissions = () => {
  const cols = [
    { k: 'applied',   l: 'Applied',     n: 32, accent: 'var(--n400)' },
    { k: 'review',    l: 'Under review',n: 24, accent: 'var(--i-ic)', hot: true },
    { k: 'shortlist', l: 'Shortlisted', n: 18, accent: 'var(--brand)' },
    { k: 'test',      l: 'Test scheduled',n: 14, accent: 'var(--brand)' },
    { k: 'result',    l: 'Result pending',n: 9,  accent: 'var(--w-ic)' },
    { k: 'merit',     l: 'Merit / waitlist', n: 12, accent: 'var(--w-ic)' },
    { k: 'offer',     l: 'Offer issued', n: 22, accent: 'var(--i-ic)' },
    { k: 'paid',      l: 'Fee paid',    n: 18, accent: 'var(--s-ic)' },
    { k: 'confirm',   l: 'Seat confirmed',n: 14, accent: 'var(--s-ic)' },
    { k: 'onboard',   l: 'Onboarded',   n: 8,  accent: 'var(--l-ic)' },
  ];
  const cards = {
    applied: [
      { n: 'Arjun Mehta',    g: 'Grade 6',  d: '24 May', p: 'Mr. Mehta',    docs: { v: 2, p: 3, m: 1 } },
      { n: 'Kiara Bose',     g: 'Grade 9',  d: '23 May', p: 'Mrs. Bose',    docs: { v: 4, p: 1, m: 1 } },
      { n: 'Veer Ahuja',     g: 'Grade 6',  d: '23 May', p: 'Mr. Ahuja',    docs: { v: 1, p: 3, m: 2 } },
    ],
    review: [
      { n: 'Riya Saxena',    g: 'Grade 9',  d: '20 May', p: 'Mr. Saxena',   docs: { v: 5, p: 1, m: 0 }, urgent: true },
      { n: 'Yuvraj Singh',   g: 'Grade 6',  d: '20 May', p: 'Col. Singh',   docs: { v: 4, p: 2, m: 0 } },
      { n: 'Anaisha Patel',  g: 'Grade 11', d: '21 May', p: 'Mrs. Patel',   docs: { v: 5, p: 0, m: 1 } },
    ],
    shortlist: [
      { n: 'Devansh Kapoor', g: 'Grade 6',  d: '18 May', p: 'Mrs. Kapoor',  docs: { v: 6, p: 0, m: 0 }, score: 84 },
      { n: 'Pari Iyer',      g: 'Grade 9',  d: '18 May', p: 'Mr. Iyer',     docs: { v: 6, p: 0, m: 0 }, score: 91 },
    ],
    test: [
      { n: 'Ishaan Joshi',   g: 'Grade 6',  d: '15 May', p: 'Mr. Joshi',    docs: { v: 6, p: 0, m: 0 }, slot: 'Sat 31 · 10am' },
      { n: 'Avani Rao',      g: 'Grade 11', d: '15 May', p: 'Mr. Rao',      docs: { v: 6, p: 0, m: 0 }, slot: 'Sat 31 · 11am' },
    ],
    result: [
      { n: 'Krish Nanda',    g: 'Grade 9',  d: '14 May', p: 'Mrs. Nanda',   docs: { v: 6, p: 0, m: 0 }, score: 78 },
    ],
    merit: [
      { n: 'Aisha Khan',     g: 'Grade 6',  d: '12 May', p: 'Mrs. Khan',    docs: { v: 6, p: 0, m: 0 }, rank: 'Merit · #3' },
      { n: 'Rudra Sharma',   g: 'Grade 11', d: '12 May', p: 'Mr. Sharma',   docs: { v: 6, p: 0, m: 0 }, rank: 'Waitlist · #2' },
    ],
    offer: [
      { n: 'Saira Hussain',  g: 'Grade 6',  d: '10 May', p: 'Mr. Hussain',  docs: { v: 6, p: 0, m: 0 }, exp: 'expires 03 Jun' },
      { n: 'Manav Gupta',    g: 'Grade 11', d: '10 May', p: 'Mr. Gupta',    docs: { v: 6, p: 0, m: 0 }, exp: 'expires 05 Jun' },
    ],
    paid: [
      { n: 'Tara Bhalla',    g: 'Grade 6',  d: '06 May', p: 'Mrs. Bhalla',  docs: { v: 6, p: 0, m: 0 }, fee: '₹ 42,000' },
    ],
    confirm: [
      { n: 'Aadhya Verma',   g: 'Grade 6',  d: '02 May', p: 'Mr. Verma',    docs: { v: 6, p: 0, m: 0 }, sid: 'STU-26-0142' },
    ],
    onboard: [
      { n: 'Reyansh Pillai', g: 'Grade 6',  d: '28 Apr', p: 'Mrs. Pillai',  docs: { v: 6, p: 0, m: 0 }, sid: 'STU-26-0118', kit: '4/5' },
    ],
  };

  return (
    <ErpShell active="admissions" title="Admission pipeline" breadcrumb={['Home', 'Admissions', 'Pipeline']}>
      {/* Filter bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All grades', 'AY 2026–27', 'Last 30 days'].map((c, i) => (
            <span key={i} className="badge badge-n" style={{ background: i === 0 ? 'var(--brand-lt)' : 'var(--n100)', color: i === 0 ? 'var(--brand-tx)' : 'var(--n700)', borderColor: i === 0 ? 'var(--brand)' : 'var(--n200)' }}>{c} <Icon name="chevron-down" size={10}/></span>
          ))}
        </div>
        <span style={{ width: 1, height: 16, background: 'var(--n200)' }}/>
        <span style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>124 active · 18 new this week</span>
        <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button style={{...erpBtnSm, background: 'transparent', color: 'var(--n700)', borderColor: 'var(--n300)'}}><Icon name="sliders" size={11}/> filters</button>
          <button style={{...erpBtnSm, background: 'transparent', color: 'var(--n700)', borderColor: 'var(--n300)'}}>switch to table</button>
          <button style={erpBtnSm}><Icon name="plus" size={11}/> new application</button>
        </span>
      </div>

      {/* Kanban scroller */}
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8 }}>
        {cols.map(col => (
          <div key={col.k} style={{ flex: '0 0 220px', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            {/* Column header */}
            <div style={{ padding: '8px 10px', background: 'var(--n0)', border: '1px solid var(--n200)', borderBottom: 0, borderRadius: '2px 2px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: 1, background: col.accent }}/>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--n900)', letterSpacing: '0.02em' }}>{col.l}</span>
              </div>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, color: col.hot ? 'var(--w-tx)' : 'var(--n500)' }}>{col.n}</span>
            </div>

            {/* Column body */}
            <div style={{ background: col.hot ? 'var(--w-bg)' : 'var(--n100)', border: '1px solid var(--n200)', borderTop: 0, borderRadius: '0 0 2px 2px', padding: 6, minHeight: 280, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(cards[col.k] || []).map((c, i) => <KanbanCard key={i} c={c} col={col.k}/>)}
              {(cards[col.k] || []).length < col.n && (
                <div style={{ fontSize: 10, color: 'var(--n500)', textAlign: 'center', padding: '4px 0', fontFamily: 'var(--f-mono)' }}>
                  +{col.n - (cards[col.k]?.length || 0)} more
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </ErpShell>
  );
};

const KanbanCard = ({ c, col }) => (
  <div style={{
    background: 'var(--n0)', borderRadius: 2,
    border: c.urgent ? '1px solid var(--d-bd)' : '1px solid var(--n200)',
    padding: '8px 10px', cursor: 'grab',
    boxShadow: '0 1px 0 rgba(26,21,18,0.04)',
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{c.n}</div>
        <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{c.g} · {c.d}</div>
      </div>
      {c.urgent && <Icon name="alert-triangle" size={12} stroke={2} style={{ color: 'var(--d-ic)' }}/>}
    </div>

    <div style={{ fontSize: 10, color: 'var(--n600)', marginTop: 4 }}>{c.p}</div>

    {/* Document badges */}
    <div style={{ display: 'flex', gap: 4, marginTop: 8, alignItems: 'center' }}>
      <div title="verified" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9, color: 'var(--s-ic)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
        <Icon name="circle-check" size={11} stroke={2.4}/> {c.docs.v}
      </div>
      {c.docs.p > 0 && (
        <div title="pending" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9, color: 'var(--w-ic)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
          <Icon name="hourglass" size={11} stroke={2.4}/> {c.docs.p}
        </div>
      )}
      {c.docs.m > 0 && (
        <div title="missing" style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9, color: 'var(--d-ic)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
          <Icon name="circle-x" size={11} stroke={2.4}/> {c.docs.m}
        </div>
      )}
      {c.score && <span style={{ marginLeft: 'auto', fontSize: 10, fontFamily: 'var(--f-mono)', fontWeight: 600, color: 'var(--n900)', background: 'var(--n100)', padding: '1px 5px', borderRadius: 2 }}>{c.score}/100</span>}
      {c.slot && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--brand-tx)', fontWeight: 600 }}>{c.slot}</span>}
      {c.rank && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--w-tx)', fontWeight: 600 }}>{c.rank}</span>}
      {c.exp  && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--i-tx)', fontWeight: 600 }}>{c.exp}</span>}
      {c.fee  && <span style={{ marginLeft: 'auto', fontSize: 10, fontFamily: 'var(--f-mono)', color: 'var(--s-tx)', fontWeight: 600 }}>{c.fee}</span>}
      {c.sid  && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--n600)', fontWeight: 600 }}>{c.sid}</span>}
    </div>

    {c.kit && (
      <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
        <div className="bar-track" style={{ flex: 1, height: 3 }}>
          <div className="bar-fill" style={{ width: `${(parseInt(c.kit, 10) / 5) * 100}%` }}/>
        </div>
        <span style={{ fontSize: 9, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{c.kit}</span>
      </div>
    )}
  </div>
);

Object.assign(window, { ErpPrincipal, ErpAttendance, ErpAdmissions });
