// =================================================================
// TEACHER APP — Mobile, 3px radius, efficient/POS-like, INPUT surface
// Screens: T1 Today · T2 Attendance Marking · T7 Topic Tracker
// =================================================================

const tPad = { padding: '0 14px' };
const tCard = {
  background: 'var(--n0)', border: '1px solid var(--n200)',
  borderRadius: 3, padding: 14,
};

// ----- Teacher top bar — role-context switcher -----
const TeacherTopBar = ({ context = 'Subject: Physics → IX-B', pending = 4, offline = false }) => (
  <div style={{ background: 'var(--n0)', borderBottom: '1px solid var(--n200)' }}>
    {offline && (
      <div style={{ background: 'var(--n150)', padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--n700)', fontWeight: 600 }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--n500)' }}/>
        Offline · 2 items will sync when connected
      </div>
    )}
    <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
      <Avatar initials="MI" size={32} tone="brand"/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 9, color: 'var(--n500)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>ROLE</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>{context}</span>
          <Icon name="chevron-down" size={13} style={{ color: 'var(--n500)' }}/>
        </div>
      </div>
      <button style={{ border: 0, background: 'var(--n100)', width: 32, height: 32, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Icon name="inbox" size={16} stroke={1.8} style={{ color: 'var(--n700)' }}/>
        {pending > 0 && (
          <span style={{ position: 'absolute', top: -4, right: -4, padding: '1px 4px', borderRadius: 3, background: 'var(--d-ic)', color: 'var(--n0)', fontSize: 9, fontWeight: 700, fontFamily: 'var(--f-mono)' }}>{pending}</span>
        )}
      </button>
    </div>
  </div>
);

// ----- Bottom tab bar -----
const TeacherTabs = ({ active = 'today' }) => {
  const tabs = [
    { k: 'today',    i: 'home',       l: 'Today' },
    { k: 'classes',  i: 'users',      l: 'Classes' },
    { k: 'marks',    i: 'sparkle',    l: 'Marks' },
    { k: 'tasks',    i: 'list',       l: 'Tasks' },
    { k: 'me',       i: 'briefcase',  l: 'Me' },
  ];
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', background: 'var(--n0)', borderTop: '1px solid var(--n200)', paddingTop: 6, paddingBottom: 26 }}>
      {tabs.map(t => {
        const on = t.k === active;
        return (
          <div key={t.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, padding: '4px 0', position: 'relative' }}>
            {on && <div style={{ position: 'absolute', top: -6, left: '30%', right: '30%', height: 2, background: 'var(--brand)' }}/>}
            <Icon name={t.i} size={18} stroke={on ? 2 : 1.6} style={{ color: on ? 'var(--brand)' : 'var(--n400)' }}/>
            <span style={{ fontSize: 10, fontWeight: on ? 600 : 500, color: on ? 'var(--n900)' : 'var(--n500)' }}>{t.l}</span>
          </div>
        );
      })}
    </div>
  );
};

// =================================================================
// T1 — Today View (anchor screen)
// =================================================================
const TeacherToday = () => {
  const periods = [
    { p: 'P1', t: '7:45', dur: '45m', s: 'Assembly',   c: 'Whole school', r: 'Auditorium', done: true },
    { p: 'P2', t: '8:30', dur: '45m', s: 'Physics',    c: 'IX-B',         r: 'Lab L-3',     now: true, tasks: 2 },
    { p: 'P3', t: '9:20', dur: '45m', s: 'Physics',    c: 'X-A',          r: 'Room 207',    next: true },
    { p: 'P4', t: '10:10',dur: '45m', s: 'Free',       c: 'Free period',  r: '—',           free: true },
    { p: 'P5', t: '11:30',dur: '45m', s: 'Physics',    c: 'XI-Sci',       r: 'Lab L-3',     sub: 'Mrs. D\u2019Souza absent' },
    { p: 'P6', t: '12:20',dur: '45m', s: 'Physics',    c: 'IX-A',         r: 'Lab L-3' },
  ];
  return (
    <div style={{ background: 'var(--n50)', minHeight: '100%', paddingBottom: 90 }} className="surface-teacher">
      <TeacherTopBar pending={4}/>

      {/* Header strip */}
      <div style={{ ...tPad, paddingTop: 14, paddingBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--n500)', fontWeight: 600, letterSpacing: '0.04em' }}>WED · 28 MAY · WEEK 5</div>
          <div className="h-disp" style={{ fontSize: 22, marginTop: 2 }}>Today · 6 periods</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--f-mono)', fontSize: 16, color: 'var(--n900)', fontWeight: 600 }}>8:42 am</div>
          <div style={{ fontSize: 10, color: 'var(--brand)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 1 }}>P2 · in progress</div>
        </div>
      </div>

      {/* Period timeline */}
      <div style={{ ...tPad, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {periods.map(p => <PeriodRow key={p.p} p={p}/>)}
      </div>

      <TeacherTabs active="today"/>
    </div>
  );
};

const PeriodRow = ({ p }) => {
  if (p.free) {
    return (
      <div style={{ ...tCard, padding: '12px 14px', background: 'var(--n100)', borderColor: 'transparent', display: 'flex', alignItems: 'center', gap: 12, opacity: 0.7 }}>
        <div style={{ width: 38, textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)', fontWeight: 600 }}>{p.t}</div>
          <div style={{ fontSize: 9, color: 'var(--n400)', fontWeight: 700, marginTop: 1 }}>{p.p}</div>
        </div>
        <div style={{ flex: 1, fontSize: 13, color: 'var(--n500)', fontStyle: 'italic' }}>Free period · {p.dur}</div>
      </div>
    );
  }
  const accent = p.now ? 'var(--brand)' : p.sub ? 'var(--w-ic)' : p.done ? 'var(--n300)' : 'var(--n200)';
  return (
    <div style={{
      ...tCard, padding: 0, overflow: 'hidden', position: 'relative',
      borderColor: p.now ? 'var(--brand)' : 'var(--n200)',
      opacity: p.done ? 0.55 : 1,
    }}>
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 0 }}>
        <div style={{ width: 4, background: accent }}/>
        <div style={{ width: 56, padding: '12px 4px', textAlign: 'center', borderRight: '1px solid var(--n100)', background: p.now ? 'var(--brand-lt)' : 'transparent' }}>
          <div style={{ fontFamily: 'var(--f-mono)', fontSize: 12, color: p.now ? 'var(--brand-tx)' : 'var(--n700)', fontWeight: 600 }}>{p.t}</div>
          <div style={{ fontSize: 9, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.08em', marginTop: 2 }}>{p.p}</div>
          {p.now && (
            <div style={{ marginTop: 6, display: 'inline-flex', padding: '1px 5px', borderRadius: 2, background: 'var(--brand)', color: 'var(--n0)', fontSize: 8, fontWeight: 700, letterSpacing: '0.06em' }}>
              NOW
            </div>
          )}
        </div>
        <div style={{ flex: 1, padding: '12px 14px', minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--n900)' }}>{p.s} · <span style={{ color: 'var(--n600)', fontWeight: 500 }}>{p.c}</span></div>
              <div style={{ fontSize: 11, color: 'var(--n500)', marginTop: 2, fontFamily: 'var(--f-mono)' }}>{p.r}</div>
              {p.sub && (
                <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 7px', borderRadius: 3, background: 'var(--w-bg)', border: '0.5px solid var(--w-bd)', color: 'var(--w-tx)', fontSize: 10, fontWeight: 600 }}>
                  <Icon name="alert-triangle" size={11} stroke={2.4}/> Sub duty · {p.sub}
                </div>
              )}
            </div>
            {p.done && <Icon name="check-check" size={16} stroke={2} style={{ color: 'var(--s-ic)' }}/>}
            {p.next && <Icon name="chevron-right" size={16} stroke={1.8} style={{ color: 'var(--n400)' }}/>}
          </div>
          {p.now && (
            <div style={{ marginTop: 12, display: 'flex', gap: 6 }}>
              <Plunk sm icon="circle-check">mark attendance</Plunk>
              <Plunk sm variant="ghost" icon="check">topic done</Plunk>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// =================================================================
// T2 — Attendance Marking
// =================================================================
const TeacherAttendance = () => {
  // Present is default; teacher only taps exceptions.
  const initial = {
    1: 'p', 2: 'p', 3: 'p', 4: 'a',
    5: 'p', 6: 'l', 7: 'p', 8: 'p',
    9: 'p', 10: 'leave', 11: 'a', 12: 'p',
    13: 'p', 14: 'p', 15: 'p', 16: 'p',
  };
  const STUDENTS = [
    [1, 'Aanya Sharma',    'AS'],
    [2, 'Aarush Mehta',    'AM'],
    [3, 'Ananya Krishnan', 'AK'],
    [4, 'Diya Nair',       'DN'],
    [5, 'Ishaan Khanna',   'IK'],
    [6, 'Kabir Patel',     'KP'],
    [7, 'Mihika Roy',      'MR'],
    [8, 'Neel Banerjee',   'NB'],
    [9, 'Priya Reddy',     'PR'],
    [10,'Rohan Joshi',     'RJ'],
    [11,'Saanvi Singh',    'SS'],
    [12,'Tanvi Verma',     'TV'],
    [13,'Uday Iyer',       'UI'],
    [14,'Vihaan Kapoor',   'VK'],
    [15,'Yash Kumar',      'YK'],
    [16,'Zara Khan',       'ZK'],
  ];
  const [marks, setMarks] = React.useState(initial);
  const cycle = r => {
    if (marks[r] === 'leave') return;
    const next = { p: 'a', a: 'l', l: 'p' };
    setMarks(m => ({ ...m, [r]: next[m[r]] }));
  };

  const counts = Object.values(marks).reduce((a, v) => ({ ...a, [v]: (a[v] || 0) + 1 }), {});

  return (
    <div style={{ background: 'var(--n50)', minHeight: '100%', paddingBottom: 120, display: 'flex', flexDirection: 'column' }} className="surface-teacher">
      <TeacherTopBar offline pending={4}/>

      {/* Class header */}
      <div style={{ background: 'var(--n0)', borderBottom: '1px solid var(--n200)', padding: '12px 14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--brand-tx)', fontFamily: 'var(--f-mono)', fontWeight: 600, letterSpacing: '0.06em' }}>P2 · 8:30–9:15 · PHYSICS</div>
            <div className="h-disp" style={{ fontSize: 22, marginTop: 2 }}>Class IX-B</div>
            <div style={{ fontSize: 12, color: 'var(--n500)', marginTop: 2 }}>16 students · 1 on approved leave</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--f-mono)', fontSize: 22, fontWeight: 600, color: 'var(--n900)' }}>{counts.p || 0}<span style={{ fontSize: 13, color: 'var(--n500)' }}>/16</span></div>
            <div style={{ fontSize: 10, color: 'var(--s-ic)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 1 }}>Present</div>
          </div>
        </div>
        <div style={{ marginTop: 12, padding: '8px 12px', background: 'var(--brand-lt)', borderRadius: 3, fontSize: 12, color: 'var(--brand-tx)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <Icon name="sparkle" size={14} stroke={2} style={{ color: 'var(--brand)', flexShrink: 0, marginTop: 1 }}/>
          <span>All students start as <strong>Present</strong>. Tap only the exceptions.</span>
        </div>
      </div>

      {/* Mini summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 1, background: 'var(--n200)', borderBottom: '1px solid var(--n200)' }}>
        {[
          { k: 'p', l: 'present', n: counts.p || 0, c: 'var(--s-ic)' },
          { k: 'a', l: 'absent',  n: counts.a || 0, c: 'var(--d-ic)' },
          { k: 'l', l: 'late',    n: counts.l || 0, c: 'var(--w-ic)' },
          { k: 'leave', l: 'leave', n: counts.leave || 0, c: 'var(--l-ic)' },
        ].map(s => (
          <div key={s.k} style={{ background: 'var(--n0)', padding: '8px 6px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--f-mono)', fontSize: 16, fontWeight: 600, color: s.c }}>{s.n}</div>
            <div style={{ fontSize: 9, color: 'var(--n500)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Student rows */}
      <div style={{ flex: 1, padding: '10px 14px' }}>
        {STUDENTS.map(([r, name, ini]) => {
          const m = marks[r];
          const cfg = {
            p:     { bg: 'transparent',   tx: 'var(--n900)', tag: 'Present', tagBg: null,            iconBg: 'var(--s-bg)',  iconC: 'var(--s-ic)',  iconN: 'circle-check' },
            a:     { bg: 'var(--d-bg)',   tx: 'var(--d-tx)', tag: 'Absent',  tagBg: 'var(--d-ic)',   iconBg: 'var(--d-bg)',  iconC: 'var(--d-ic)',  iconN: 'circle-x' },
            l:     { bg: 'var(--w-bg)',   tx: 'var(--w-tx)', tag: 'Late',    tagBg: 'var(--w-ic)',   iconBg: 'var(--w-bg)',  iconC: 'var(--w-ic)',  iconN: 'clock' },
            leave: { bg: 'var(--l-bg)',   tx: 'var(--l-tx)', tag: 'On leave',tagBg: 'var(--l-ic)',   iconBg: 'var(--l-bg)',  iconC: 'var(--l-ic)',  iconN: 'paperclip' },
          }[m];
          return (
            <div key={r} onClick={() => cycle(r)} style={{
              ...tCard, padding: '10px 12px', marginBottom: 6,
              display: 'flex', alignItems: 'center', gap: 10,
              background: cfg.bg !== 'transparent' ? cfg.bg : 'var(--n0)',
              borderColor: m === 'p' ? 'var(--n100)' : 'transparent',
              cursor: m === 'leave' ? 'default' : 'pointer',
              transition: 'all 0.15s ease',
            }}>
              <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n400)', width: 18, fontWeight: 600 }}>#{r}</div>
              <div style={{ width: 32, height: 32, borderRadius: 3, background: cfg.iconBg, color: cfg.iconC, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'var(--f-body)', fontWeight: 600, fontSize: 11 }}>
                {m === 'p' ? ini : <Icon name={cfg.iconN} size={16} stroke={2.2}/>}
              </div>
              <div style={{ flex: 1, fontSize: 14, color: cfg.tx, fontWeight: m === 'p' ? 500 : 600 }}>{name}</div>
              {m !== 'p' && (
                <span style={{ fontSize: 10, fontWeight: 700, color: cfg.tagBg ? 'var(--n0)' : 'var(--n900)', background: cfg.tagBg || 'var(--n200)', padding: '3px 7px', borderRadius: 2, letterSpacing: '0.04em' }}>{cfg.tag}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Sticky submit */}
      <div style={{ position: 'absolute', bottom: 76, left: 0, right: 0, padding: '12px 14px', background: 'var(--n0)', borderTop: '1px solid var(--n200)' }}>
        <Plunk full icon="check-check">
          submit · {counts.p || 0} present, {counts.a || 0} absent, {counts.l || 0} late
        </Plunk>
      </div>

      <TeacherTabs active="classes"/>
    </div>
  );
};

// =================================================================
// T7 — Topic Tracker (one-tap syllabus marking)
// =================================================================
const TeacherTopics = () => {
  const week = [
    { day: 'Mon 26', t: 'Physics · IX-B', topics: [
      { n: 'Ch.4 · Refraction · introduction', s: 'done' },
      { n: 'Ch.4 · Refraction · Snell\'s law',  s: 'done' },
    ]},
    { day: 'Tue 27', t: 'Physics · IX-B', topics: [
      { n: 'Ch.4 · Refraction · examples',     s: 'done' },
      { n: 'Ch.4 · Refraction · lab observation', s: 'partial', note: 'short by 12 min' },
    ]},
    { day: 'Wed 28 · today', t: 'Physics · IX-B', topics: [
      { n: 'Ch.4 · Refraction · numerical practice', s: 'pending', planned: true },
      { n: 'Ch.4 · Refraction · revision',           s: 'pending', planned: true },
    ]},
    { day: 'Thu 29', t: 'Physics · IX-B', topics: [
      { n: 'Ch.5 · Lenses · introduction',  s: 'upcoming' },
      { n: 'Ch.5 · Lenses · ray diagrams',  s: 'upcoming' },
    ]},
    { day: 'Fri 30', t: 'Physics · IX-B', topics: [
      { n: 'Ch.5 · Lenses · numerical',     s: 'upcoming' },
    ]},
  ];
  // 14 of 22 topics done in chapter 4
  return (
    <div style={{ background: 'var(--n50)', minHeight: '100%', paddingBottom: 100 }} className="surface-teacher">
      <TeacherTopBar pending={4}/>

      <div style={{ ...tPad, paddingTop: 14, paddingBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--n500)', fontWeight: 600, letterSpacing: '0.06em' }}>SYLLABUS · IX-B PHYSICS</div>
        <div className="h-disp" style={{ fontSize: 22, marginTop: 2 }}>Pacing this week</div>
      </div>

      {/* Pacing card */}
      <div style={tPad}>
        <div style={{ ...tCard, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="eyebrow">CHAPTER 4 · REFRACTION</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 26, fontWeight: 600, color: 'var(--n900)', letterSpacing: '-0.01em' }}>14<span style={{ fontSize: 14, color: 'var(--n500)' }}>/22</span></span>
                <span style={{ fontSize: 12, color: 'var(--n500)' }}>topics covered</span>
              </div>
            </div>
            <Status kind="upcoming" label="2 days behind plan"/>
          </div>
          <div className="bar-track" style={{ marginTop: 14, height: 6 }}>
            <div className="bar-fill warn" style={{ width: '64%' }}/>
          </div>
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
            <span>actual · 64%</span>
            <span>planned · 73%</span>
          </div>

          <div className="alert alert-w" style={{ marginTop: 14, padding: '10px 12px', alignItems: 'center' }}>
            <Icon name="alert-triangle" size={16} stroke={2} style={{ color: 'var(--w-ic)', flexShrink: 0 }}/>
            <div style={{ flex: 1, fontSize: 12, lineHeight: 1.4 }}>
              Lab observation ran short on Tue. <strong>Re-plan</strong> to add 1 extra period this week?
            </div>
            <button style={{ background: 'var(--w-ic)', color: 'var(--n0)', border: 0, padding: '5px 10px', borderRadius: 2, fontSize: 11, fontWeight: 700, fontFamily: 'var(--f-body)' }}>Re-plan</button>
          </div>
        </div>
      </div>

      {/* Week list */}
      <div style={{ ...tPad, marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {week.map((d, di) => {
          const isToday = d.day.includes('today');
          return (
            <div key={di} style={{ ...tCard, padding: 0, borderColor: isToday ? 'var(--brand)' : 'var(--n200)' }}>
              <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--n100)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', background: isToday ? 'var(--brand-lt)' : 'transparent' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: isToday ? 'var(--brand-tx)' : 'var(--n700)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{d.day}</span>
                <span style={{ fontSize: 10, fontFamily: 'var(--f-mono)', color: 'var(--n500)' }}>{d.t}</span>
              </div>
              <div style={{ padding: '6px 0' }}>
                {d.topics.map((tp, ti) => <TopicRow key={ti} topic={tp} active={isToday && tp.planned}/>)}
              </div>
            </div>
          );
        })}
      </div>

      <TeacherTabs active="tasks"/>
    </div>
  );
};

const TopicRow = ({ topic, active }) => {
  const [state, setState] = React.useState(topic.s);
  const opts = [
    { k: 'done',    l: 'Done',    i: 'check', c: 'var(--s-ic)', bg: 'var(--s-bg)' },
    { k: 'partial', l: 'Partial', i: 'hourglass', c: 'var(--w-ic)', bg: 'var(--w-bg)' },
    { k: 'skipped', l: 'Skip',    i: 'x', c: 'var(--d-ic)', bg: 'var(--d-bg)' },
  ];
  const passive = state === 'upcoming' || state === 'pending';
  const indicator = state === 'done' ? { i: 'check-check', c: 'var(--s-ic)' }
                  : state === 'partial' ? { i: 'hourglass', c: 'var(--w-ic)' }
                  : state === 'skipped' ? { i: 'circle-x', c: 'var(--d-ic)' }
                  : state === 'pending' ? { i: 'hourglass', c: 'var(--n400)' }
                  : { i: 'clock', c: 'var(--n400)' };
  return (
    <div style={{
      padding: '10px 14px',
      display: 'flex', alignItems: 'center', gap: 10,
      opacity: state === 'upcoming' ? 0.55 : 1,
    }}>
      <Icon name={indicator.i} size={16} stroke={2} style={{ color: indicator.c, flexShrink: 0 }}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, color: 'var(--n900)', fontWeight: state === 'done' ? 500 : 600, textDecoration: state === 'skipped' ? 'line-through' : 'none' }}>{topic.n}</div>
        {topic.note && <div style={{ fontSize: 11, color: 'var(--w-tx)', marginTop: 2 }}>{topic.note}</div>}
      </div>
      {active && (
        <div style={{ display: 'flex', gap: 4 }}>
          {opts.map(o => (
            <button key={o.k} onClick={() => setState(o.k)} style={{
              background: state === o.k ? o.c : 'var(--n0)',
              color: state === o.k ? 'var(--n0)' : o.c,
              border: `1px solid ${state === o.k ? o.c : 'var(--n200)'}`,
              padding: '4px 8px', borderRadius: 2, fontSize: 10, fontWeight: 700,
              fontFamily: 'var(--f-body)', letterSpacing: '0.04em',
              cursor: 'pointer', transition: 'all 0.12s ease',
              display: 'inline-flex', alignItems: 'center', gap: 3,
            }}>
              <Icon name={o.i} size={10} stroke={2.5}/> {o.l}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

Object.assign(window, { TeacherToday, TeacherAttendance, TeacherTopics });
