// Student-specific components

const STUDENT_NAV = [
  { key: 'today', icon: 'home', label: 'today' },
  { key: 'classes', icon: 'calendar', label: 'classes' },
  { key: 'homework', icon: 'file-text', label: 'homework', badge: '3' },
  { key: 'grades', icon: 'trending-up', label: 'grades' },
  { divider: true },
  { group: 'school' },
  { key: 'messages', icon: 'message-square', label: 'messages', badge: '2' },
  { key: 'library', icon: 'book-open', label: 'library' },
  { key: 'profile', icon: 'user', label: 'profile' },
];

// Welcome strip — large warm greeting card
const WelcomeStrip = () => (
  <div style={{
    background: 'linear-gradient(135deg, var(--paper-0) 0%, var(--accent-soft) 100%)',
    border: '1px solid var(--ink-100)',
    borderRadius: 4,
    padding: '28px 32px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 24,
  }}>
    <div>
      <div className="eyebrow" style={{ marginBottom: 6 }}>monday · 12 may</div>
      <h1 className="page-title" style={{ fontSize: 32 }}>good morning, Aanya</h1>
      <div style={{ fontSize: 14, color: 'var(--fg-2)', marginTop: 6 }}>
        3 things need your attention today · Physics in 20 minutes
      </div>
    </div>
    <div style={{ display: 'flex', gap: 16 }}>
      <MiniStat v="82%" l="this week attendance"/>
      <MiniStat v="3 / 4" l="homework done"/>
      <MiniStat v="85.2" l="term average"/>
    </div>
  </div>
);
const MiniStat = ({ v, l }) => (
  <div style={{ minWidth: 110 }}>
    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em', color: 'var(--ink-900)', fontVariantNumeric: 'tabular-nums' }}>{v}</div>
    <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{l}</div>
  </div>
);

// Schedule list (interactive — clicking a class shows its details)
const ScheduleList = () => {
  const items = [
    { t: '7:45', e: '8:30', n: 'Assembly', s: 'main hall · Mr. Patel', state: 'done' },
    { t: '8:30', e: '9:15', n: 'Physics', s: 'Lab 2 · Ms. Iyer · bring lab notebook', state: 'now' },
    { t: '9:20', e: '10:05', n: 'Mathematics', s: 'Room 204 · Mr. Rao', state: 'next' },
    { t: '10:10', e: '10:55', n: 'Hindi', s: 'Room 112 · Ms. Joshi', state: 'next' },
    { t: '11:00', e: '11:30', n: 'Break', s: 'cafeteria', state: 'next', kind: 'break' },
    { t: '11:30', e: '12:15', n: 'Social Studies', s: 'Room 207 · Mr. Banerjee', state: 'next' },
    { t: '12:20', e: '1:05', n: 'Computer Lab', s: 'Lab 1 · Ms. Roy', state: 'next' },
  ];
  return (
    <div className="card-elev card">
      <SectionHeader title="today's schedule" action={<a style={{ fontSize: 13 }}>open full week →</a>}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {items.map((c, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '76px 6px 1fr auto',
            gap: 14, alignItems: 'center', padding: '12px 14px',
            borderRadius: 3,
            background: c.state === 'now' ? 'var(--accent-soft)' : c.kind === 'break' ? 'transparent' : 'transparent',
            opacity: c.state === 'done' ? 0.55 : 1,
            border: c.kind === 'break' ? '1px dashed var(--ink-200)' : 'none',
            transition: 'all var(--t-fast) var(--ease)',
            cursor: 'pointer',
          }}
          onMouseEnter={e => { if (c.state !== 'now' && c.kind !== 'break') e.currentTarget.style.background = 'var(--ink-50)'; }}
          onMouseLeave={e => { if (c.state !== 'now' && c.kind !== 'break') e.currentTarget.style.background = 'transparent'; }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--fg-1)', fontSize: 14 }}>
              {c.t}<div style={{ fontSize: 11, color: 'var(--fg-3)', fontWeight: 500, marginTop: 2 }}>— {c.e}</div>
            </div>
            <div style={{
              width: 4, height: 32, borderRadius: 999,
              background: c.state === 'now' ? 'var(--accent-ink)' : c.state === 'done' ? 'var(--ink-200)' : c.kind === 'break' ? 'transparent' : 'var(--ink-700)'
            }}/>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: c.state === 'done' ? 'var(--fg-3)' : 'var(--fg-1)', textDecoration: c.state === 'done' ? 'line-through' : 'none' }}>
                {c.n}
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 2 }}>{c.s}</div>
            </div>
            {c.state === 'now' && <Pill kind="accent" dot={false}>now</Pill>}
            {c.state === 'done' && <Pill kind="neutral">done</Pill>}
            {c.state === 'next' && i === 2 && <Pill kind="neutral">next</Pill>}
          </div>
        ))}
      </div>
    </div>
  );
};

// Homework board — interactive toggle to mark as done
const HomeworkBoard = () => {
  const [items, setItems] = React.useState([
    { id: 1, subject: 'Physics', task: 'Lab report on refraction', due: 'today · 6pm', done: false, urgent: true },
    { id: 2, subject: 'Mathematics', task: 'Exercise 7B, questions 1–10', due: 'tomorrow', done: false },
    { id: 3, subject: 'Hindi', task: 'Read chapter 4, prepare summary', due: 'Wed, 14 May', done: false },
    { id: 4, subject: 'Computer', task: 'Submit Scratch animation', due: 'Mon, 12 May', done: true },
  ]);
  return (
    <div className="card-elev card">
      <SectionHeader title="homework" action={<span style={{ fontSize: 13, color: 'var(--fg-3)' }}>{items.filter(i => !i.done).length} pending · {items.filter(i => i.done).length} done</span>}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(it => (
          <label key={it.id} style={{
            display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 12, alignItems: 'center',
            padding: '12px 14px', borderRadius: 3,
            border: '1px solid var(--ink-100)',
            background: it.done ? 'var(--ink-50)' : 'var(--paper-0)',
            cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)',
          }}>
            <Checkbox checked={it.done} onChange={() => setItems(items.map(x => x.id === it.id ? { ...x, done: !x.done } : x))}/>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: it.done ? 'var(--fg-3)' : 'var(--fg-1)', textDecoration: it.done ? 'line-through' : 'none' }}>
                {it.task}
              </div>
              <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 2 }}>
                {it.subject} · due {it.due}
              </div>
            </div>
            {it.urgent && !it.done && <Pill kind="warning">due today</Pill>}
            {it.done && <Pill kind="success">submitted</Pill>}
          </label>
        ))}
      </div>
    </div>
  );
};

const Checkbox = ({ checked, onChange }) => (
  <div onClick={onChange} style={{
    width: 20, height: 20, borderRadius: 2,
    border: '1.5px solid ' + (checked ? 'var(--accent-ink)' : 'var(--ink-300)'),
    background: checked ? 'var(--accent-ink)' : 'transparent',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'white', cursor: 'pointer',
    transition: 'all var(--t-fast) var(--ease)',
    flexShrink: 0,
  }}>
    {checked && <Icon name="check" size={12} stroke={2.5}/>}
  </div>
);

// Grades trend mini-chart
const GradesPanel = () => (
  <div className="card-elev card">
    <SectionHeader title="grades this term" action={<a style={{ fontSize: 13 }}>full report →</a>}/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {[
        { s: 'Physics', score: 86, change: 4 },
        { s: 'Mathematics', score: 91, change: 2 },
        { s: 'Hindi', score: 79, change: -2 },
        { s: 'Social Studies', score: 88, change: 3 },
        { s: 'Computer', score: 95, change: 1 },
      ].map(g => (
        <div key={g.s} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 60px 60px', gap: 14, alignItems: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg-1)' }}>{g.s}</div>
          <div style={{ height: 6, background: 'var(--ink-100)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${g.score}%`, background: 'var(--ink-900)', borderRadius: 999, transition: 'width var(--t-slow) var(--ease)' }}/>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--fg-1)', fontVariantNumeric: 'tabular-nums' }}>{g.score}%</div>
          <div style={{ fontSize: 11, color: g.change > 0 ? 'var(--success)' : 'var(--danger)' }}>
            {g.change > 0 ? '↑' : '↓'} {Math.abs(g.change)}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Milestones / achievements track
const Milestones = () => (
  <div className="card-elev card">
    <SectionHeader title="term milestones" action={<span style={{ fontSize: 13, color: 'var(--fg-3)' }}>4 of 6 reached</span>}/>
    <div style={{ position: 'relative', padding: '16px 0' }}>
      <div style={{ position: 'absolute', top: 28, left: 14, right: 14, height: 2, background: 'var(--ink-100)' }}/>
      <div style={{ position: 'absolute', top: 28, left: 14, width: 'calc((100% - 28px) * 0.67)', height: 2, background: 'var(--ink-900)' }}/>
      <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
        {[
          { l: 'mid-term', done: true },
          { l: 'project 1', done: true },
          { l: 'project 2', done: true },
          { l: 'oral exam', done: true },
          { l: 'finals', done: false },
          { l: 'sports day', done: false },
        ].map((m, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 24, height: 24, borderRadius: 999,
              background: m.done ? 'var(--ink-900)' : 'var(--paper-0)',
              border: m.done ? 'none' : '1.5px solid var(--ink-300)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white',
            }}>
              {m.done && <Icon name="check" size={12} stroke={2.5}/>}
            </div>
            <div style={{ fontSize: 11, color: m.done ? 'var(--fg-1)' : 'var(--fg-3)', fontWeight: m.done ? 500 : 400 }}>{m.l}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// Messages preview
const MessagesPreview = () => (
  <div className="card-elev card">
    <SectionHeader title="recent notes from teachers" action={<a style={{ fontSize: 13 }}>open inbox →</a>}/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {[
        { i: 'MI', n: 'Ms. Iyer · Physics', m: 'Lovely lab report on refraction — see my note on page 3.', t: '32m', unread: true },
        { i: 'MR', n: 'Mr. Rao · Mathematics', m: 'Algebra is clicking — keep going on geometry questions 8–14.', t: '2h' },
        { i: 'MJ', n: 'Ms. Joshi · Hindi', m: 'A reminder: chapter 4 summary is due Wednesday.', t: 'yesterday' },
      ].map((c, i) => (
        <div key={i} style={{
          display: 'flex', gap: 12, padding: '12px 8px', borderRadius: 3,
          background: c.unread ? 'var(--accent-soft)' : 'transparent',
          cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)',
        }}>
          <Avatar initials={c.i}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{c.n}</div>
              <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>{c.t}</div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--fg-2)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.m}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { STUDENT_NAV, WelcomeStrip, ScheduleList, HomeworkBoard, GradesPanel, Milestones, MessagesPreview, Checkbox });
