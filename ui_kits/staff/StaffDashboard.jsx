// Staff/Teacher-specific components

const STAFF_NAV = [
  { key: 'today', icon: 'home', label: 'today' },
  { key: 'attendance', icon: 'check-circle', label: 'attendance' },
  { key: 'gradebook', icon: 'clipboard-list', label: 'gradebook' },
  { key: 'classes', icon: 'users', label: 'my classes' },
  { divider: true },
  { group: 'workflows' },
  { key: 'circulars', icon: 'file-text', label: 'circulars' },
  { key: 'leave', icon: 'flag', label: 'leave requests', badge: '3' },
  { key: 'reports', icon: 'trending-up', label: 'term reports' },
];

// Period selector — current class context for staff
const PeriodBar = ({ period, onChange }) => {
  const periods = [
    { id: 1, t: '7:45', n: 'Assembly', s: 'all', state: 'done' },
    { id: 2, t: '8:30', n: 'Physics', s: 'IX-B', state: 'now' },
    { id: 3, t: '9:20', n: 'Physics', s: 'X-A', state: 'next' },
    { id: 4, t: '10:10', n: 'free', s: '', state: 'next' },
    { id: 5, t: '11:30', n: 'Physics', s: 'XI-Sci', state: 'next' },
    { id: 6, t: '12:20', n: 'Physics', s: 'IX-A', state: 'next' },
  ];
  return (
    <div style={{
      display: 'flex', gap: 8, padding: 8,
      background: 'var(--paper-0)', borderRadius: 4,
      border: '1px solid var(--ink-100)', marginBottom: 20,
      overflow: 'auto',
    }}>
      {periods.map(p => (
        <div key={p.id} onClick={() => onChange?.(p.id)} style={{
          padding: '10px 14px', borderRadius: 3,
          minWidth: 100, cursor: 'pointer',
          background: p.state === 'now' ? 'var(--ink-900)' : 'transparent',
          color: p.state === 'now' ? 'var(--paper-50)' : p.state === 'done' ? 'var(--fg-3)' : 'var(--fg-1)',
          opacity: p.state === 'done' ? 0.6 : 1,
          transition: 'all var(--t-fast) var(--ease)',
        }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>P{p.id} · {p.t}</div>
          <div style={{ fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-display)', marginTop: 4 }}>{p.n}</div>
          <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{p.s || '—'}</div>
        </div>
      ))}
    </div>
  );
};

// The big attendance tap-grid
const AttendanceGrid = () => {
  const STUDENTS = React.useMemo(() => [
    { r: 1, n: 'Aanya Sharma', i: 'AS' },
    { r: 2, n: 'Aarush Mehta', i: 'AM' },
    { r: 3, n: 'Ananya Krishnan', i: 'AK' },
    { r: 4, n: 'Diya Nair', i: 'DN' },
    { r: 5, n: 'Ishaan Khanna', i: 'IK' },
    { r: 6, n: 'Kabir Patel', i: 'KP' },
    { r: 7, n: 'Mihika Roy', i: 'MR' },
    { r: 8, n: 'Neel Banerjee', i: 'NB' },
    { r: 9, n: 'Priya Reddy', i: 'PR' },
    { r: 10, n: 'Rohan Joshi', i: 'RJ' },
    { r: 11, n: 'Saanvi Singh', i: 'SS' },
    { r: 12, n: 'Tanvi Verma', i: 'TV' },
    { r: 13, n: 'Uday Iyer', i: 'UI' },
    { r: 14, n: 'Vihaan Kapoor', i: 'VK' },
    { r: 15, n: 'Zara Khan', i: 'ZK' },
    { r: 16, n: 'Yash Kumar', i: 'YK' },
  ], []);
  const [marks, setMarks] = React.useState(() => Object.fromEntries(STUDENTS.map(s => [s.r, 'p'])));
  React.useEffect(() => {
    // pre-set a couple
    setMarks(m => ({ ...m, 4: 'a', 6: 'l', 11: 'a' }));
  }, []);
  const cycle = r => setMarks(m => ({ ...m, [r]: ({ p: 'a', a: 'l', l: 'p' })[m[r]] }));
  const counts = Object.values(marks).reduce((acc, v) => ({ ...acc, [v]: (acc[v] || 0) + 1 }), {});
  return (
    <div className="card-elev card" style={{ padding: 0 }}>
      <div style={{ padding: '18px 24px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--ink-100)' }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>Class IX-B · Period 2 · Physics</h2>
          <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>Mon, 12 May · tap a student to cycle present → absent → late</div>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--fg-3)' }}>
            <strong style={{ color: 'var(--success)' }}>{counts.p || 0}</strong> present ·
            <strong style={{ color: 'var(--danger)', marginLeft: 4 }}>{counts.a || 0}</strong> absent ·
            <strong style={{ color: 'var(--warning)', marginLeft: 4 }}>{counts.l || 0}</strong> late
          </span>
          <button className="btn btn-secondary btn-sm">mark all present</button>
          <button className="btn btn-primary btn-sm">save attendance</button>
        </div>
      </div>
      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {STUDENTS.map(s => {
          const st = marks[s.r];
          const cfg = {
            p: { bg: 'var(--success-soft)', border: '#c9e0d2', color: 'var(--success)', label: 'present' },
            a: { bg: 'var(--danger-soft)', border: '#e5cdc7', color: 'var(--danger)', label: 'absent' },
            l: { bg: 'var(--warning-soft)', border: '#e6d6b7', color: 'var(--warning)', label: 'late' },
          }[st];
          return (
            <div key={s.r} onClick={() => cycle(s.r)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 14px', borderRadius: 3,
              background: cfg.bg, border: `1px solid ${cfg.border}`,
              cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 999,
                background: 'var(--paper-0)', color: 'var(--ink-700)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-display)', flexShrink: 0,
              }}>{s.i}</div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.n}</div>
                <div style={{ fontSize: 11, color: cfg.color, fontWeight: 500 }}>#{s.r} · {cfg.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Grading matrix
const GradingMatrix = () => {
  const students = ['Aanya', 'Aarush', 'Ananya', 'Diya', 'Ishaan', 'Kabir', 'Mihika', 'Neel'];
  const cols = [
    { l: 'HW 1', max: 10 },
    { l: 'HW 2', max: 10 },
    { l: 'Quiz', max: 20 },
    { l: 'Lab', max: 30 },
    { l: 'Mid', max: 30 },
  ];
  const data = [
    [9, 8, 18, 27, 26],
    [8, 9, 16, 25, 24],
    [10, 10, 19, 29, 28],
    [7, 8, 14, 22, 21],
    [6, 7, 12, 20, 18],
    [9, 9, 17, 26, 25],
    [10, 9, 19, 28, 27],
    [8, 7, 15, 23, 22],
  ];
  return (
    <div className="card-elev card" style={{ padding: 0 }}>
      <div style={{ padding: '18px 24px 12px', borderBottom: '1px solid var(--ink-100)', display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, letterSpacing: '-0.01em' }}>Gradebook · IX-B Physics</h2>
          <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>tab to move across cells · numbers auto-route to report cards</div>
        </div>
        <button className="btn btn-secondary btn-sm">export to PDF</button>
      </div>
      <div style={{ overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontVariantNumeric: 'tabular-nums' }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, textAlign: 'left', paddingLeft: 24, width: 160 }}>student</th>
              {cols.map((c, i) => (
                <th key={i} style={thStyle}>{c.l}<div style={{ fontSize: 9, fontWeight: 400, color: 'var(--fg-4)', marginTop: 2 }}>/{c.max}</div></th>
              ))}
              <th style={{ ...thStyle, color: 'var(--ink-900)' }}>total<div style={{ fontSize: 9, fontWeight: 400, color: 'var(--fg-4)', marginTop: 2 }}>/100</div></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => {
              const total = data[i].reduce((a, b) => a + b, 0);
              return (
                <tr key={s} style={{ borderTop: '1px solid var(--ink-100)' }}>
                  <td style={{ ...tdStyle, textAlign: 'left', paddingLeft: 24, fontWeight: 600 }}>{s}</td>
                  {data[i].map((v, j) => (
                    <td key={j} style={tdStyle}>
                      <input type="text" defaultValue={v} style={{
                        width: 38, padding: '4px 0', textAlign: 'center',
                        border: '1px solid transparent', borderRadius: 2,
                        background: 'transparent', fontVariantNumeric: 'tabular-nums',
                        fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 500,
                        color: 'var(--fg-1)', outline: 'none',
                      }}
                      onFocus={e => { e.target.style.background = 'var(--accent-soft)'; e.target.style.borderColor = 'var(--accent-ink)'; }}
                      onBlur={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = 'transparent'; }}/>
                    </td>
                  ))}
                  <td style={{ ...tdStyle, fontWeight: 600, color: 'var(--ink-900)', fontFamily: 'var(--font-display)' }}>{total}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
const thStyle = { padding: '12px 0', fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-3)', textAlign: 'center', background: 'var(--paper-50)' };
const tdStyle = { padding: '8px 0', fontSize: 13, color: 'var(--fg-1)', textAlign: 'center' };

// Quick actions
const QuickActions = () => (
  <div className="card-elev card">
    <SectionHeader title="quick actions"/>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
      {[
        { i: 'plus', l: 'add homework', s: 'for IX-B Physics' },
        { i: 'message-square', l: 'send circular', s: '4 classes' },
        { i: 'file-text', l: 'enter test marks', s: 'mid-term' },
        { i: 'download', l: 'export reports', s: 'term II' },
      ].map(a => (
        <div key={a.l} className="card" style={{ padding: 14, cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ink-900)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--ink-100)'; }}>
          <div style={{ width: 32, height: 32, borderRadius: 3, background: 'var(--ink-900)', color: 'var(--paper-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
            <Icon name={a.i} size={16}/>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{a.l}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{a.s}</div>
        </div>
      ))}
    </div>
  </div>
);

// Pending tasks (leave requests, items to grade etc.)
const Workflows = () => (
  <div className="card-elev card">
    <SectionHeader title="needs your attention"/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {[
        { kind: 'leave', t: 'Rohan Joshi · leave 14–16 May', s: 'parent reason: family wedding', actions: ['approve', 'decline'] },
        { kind: 'grade', t: '12 lab reports awaiting grade', s: 'Physics IX-B · due Wednesday', actions: ['open'] },
        { kind: 'circular', t: 'Sports Day circular needs sign-off', s: 'Principal · sent 2h ago', actions: ['sign'] },
      ].map((w, i) => (
        <div key={i} style={{
          display: 'flex', gap: 12, padding: '12px 14px', borderRadius: 3,
          background: 'var(--paper-50)', border: '1px solid var(--ink-100)', alignItems: 'center'
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 3,
            background: w.kind === 'leave' ? 'var(--warning-soft)' : w.kind === 'grade' ? 'var(--accent-soft)' : 'var(--info-soft)',
            color: w.kind === 'leave' ? 'var(--warning)' : w.kind === 'grade' ? 'var(--accent-ink)' : 'var(--info)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name={w.kind === 'leave' ? 'flag' : w.kind === 'grade' ? 'edit' : 'file-text'} size={14}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{w.t}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{w.s}</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {w.actions.map(a => (
              <button key={a} className={`btn ${a === 'approve' || a === 'sign' || a === 'open' ? 'btn-primary' : 'btn-secondary'} btn-sm`}>{a}</button>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { STAFF_NAV, PeriodBar, AttendanceGrid, GradingMatrix, QuickActions, Workflows });
