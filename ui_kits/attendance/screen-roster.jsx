// Screen: CLASS ROSTER
// Teacher-centric: roster marking grid with 3 layout variations.
//   photos  — current photo-grid style (default)
//   list    — compact roll-call list, fastest for big classes
//   seating — classroom floorplan / desk layout
// Plus a period selector ribbon and class context header.

const ScreenRoster = ({ role, rosterMode, setRosterMode }) => {
  const [period, setPeriod] = React.useState(2);
  const [marks, setMarks] = React.useState(() => {
    const m = {};
    IXB.forEach(s => {
      m[s.r] = ({ 0: 'p', 1: 'l', 2: 'a', 3: 'leave' })[s.t];
    });
    return m;
  });
  const cycle = r => setMarks(m => ({ ...m, [r]: m[r] === 'leave' ? 'leave' : ({ p: 'a', a: 'l', l: 'p' })[m[r]] }));
  const counts = Object.values(marks).reduce((acc, v) => ({ ...acc, [v]: (acc[v] || 0) + 1 }), {});

  return (
    <div className="stack" style={{ gap: 20 }}>
      <RosterPeriodBar period={period} onChange={setPeriod}/>

      <div className="card-elev card" style={{ padding: 0 }}>
        {/* Header */}
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <div className="eyebrow">period 2 · 8:30 – 9:15</div>
            <h2 style={{ margin: '6px 0 0', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, letterSpacing: '-0.01em' }}>
              Class IX-B · Physics
            </h2>
            <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>
              16 enrolled · 1 on approved leave · tap to cycle present → absent → late
            </div>
          </div>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <RosterCounts counts={counts}/>
            <div style={{ width: 1, height: 32, background: 'var(--ink-200)' }}/>
            <RosterModeToggle mode={rosterMode} onChange={setRosterMode}/>
            <button className="btn btn-secondary btn-sm">mark all present</button>
            <button className="btn btn-primary btn-sm">save · lock entry</button>
          </div>
        </div>

        {/* Variation body */}
        {rosterMode === 'photos'  && <RosterPhotos  marks={marks} cycle={cycle}/>}
        {rosterMode === 'list'    && <RosterList    marks={marks} cycle={cycle}/>}
        {rosterMode === 'seating' && <RosterSeating marks={marks} cycle={cycle}/>}
      </div>

      <RosterNotes/>
    </div>
  );
};

const RosterPeriodBar = ({ period, onChange }) => (
  <div style={{
    display: 'flex', gap: 8, padding: 8,
    background: 'var(--paper-0)', borderRadius: 4,
    border: '1px solid var(--ink-100)',
    overflow: 'auto',
  }}>
    {PERIODS.map(p => (
      <div key={p.id} onClick={() => onChange(p.id)} style={{
        padding: '10px 14px', borderRadius: 3,
        minWidth: 100, cursor: 'pointer',
        background: period === p.id ? 'var(--ink-900)' : 'transparent',
        color: period === p.id ? 'var(--paper-50)' : p.state === 'done' ? 'var(--fg-3)' : 'var(--fg-1)',
        opacity: p.state === 'done' && period !== p.id ? 0.55 : 1,
        transition: 'all var(--t-fast) var(--ease)',
      }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>P{p.id} · {p.t}</div>
        <div style={{ fontSize: 14, fontWeight: 600, fontFamily: 'var(--font-display)', marginTop: 4 }}>{p.n}</div>
        <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{p.s || '—'}</div>
      </div>
    ))}
  </div>
);

const RosterCounts = ({ counts }) => (
  <div style={{ display: 'flex', gap: 14, fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>
    <Stat n={counts.p || 0} l="present" c="var(--success)"/>
    <Stat n={counts.a || 0} l="absent"  c="var(--danger)"/>
    <Stat n={counts.l || 0} l="late"    c="var(--warning)"/>
    <Stat n={counts.leave || 0} l="leave" c="var(--info)"/>
  </div>
);
const Stat = ({ n, l, c }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, color: c, lineHeight: 1 }}>{n}</div>
    <div style={{ fontSize: 10, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginTop: 4 }}>{l}</div>
  </div>
);

const RosterModeToggle = ({ mode, onChange }) => {
  const opts = [
    { k: 'photos',  l: 'photos' },
    { k: 'list',    l: 'list' },
    { k: 'seating', l: 'seating' },
  ];
  return (
    <div style={{ display: 'inline-flex', padding: 3, background: 'var(--paper-50)', border: '1px solid var(--ink-200)', borderRadius: 999 }}>
      {opts.map(o => (
        <button key={o.k} onClick={() => onChange(o.k)} style={{
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 11,
          padding: '5px 11px', borderRadius: 999, cursor: 'pointer', border: 'none',
          background: mode === o.k ? 'var(--ink-900)' : 'transparent',
          color: mode === o.k ? 'var(--paper-50)' : 'var(--fg-3)',
          transition: 'all var(--t-fast) var(--ease)',
        }}>{o.l}</button>
      ))}
    </div>
  );
};

// Status config helper
const cfgFor = st => ({
  p:     { bg: 'var(--success-soft)', edge: '#c9e0d2', fg: 'var(--success)', label: 'present' },
  a:     { bg: 'var(--danger-soft)',  edge: '#e5cdc7', fg: 'var(--danger)',  label: 'absent'  },
  l:     { bg: 'var(--warning-soft)', edge: '#e6d6b7', fg: 'var(--warning)', label: 'late'    },
  leave: { bg: 'var(--info-soft)',    edge: '#c7d6ea', fg: 'var(--info)',    label: 'on leave'},
})[st];

// === Variation 1: Photos ===
const RosterPhotos = ({ marks, cycle }) => (
  <div style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
    {IXB.map(s => {
      const c = cfgFor(marks[s.r]);
      return (
        <div key={s.r} onClick={() => cycle(s.r)} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px', borderRadius: 3,
          background: c.bg, border: `1px solid ${c.edge}`,
          cursor: marks[s.r] === 'leave' ? 'not-allowed' : 'pointer',
          opacity: marks[s.r] === 'leave' ? 0.7 : 1,
          transition: 'all var(--t-fast) var(--ease)',
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 999, background: 'var(--paper-0)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-display)', flexShrink: 0 }}>{s.i}</div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.n}</div>
            <div style={{ fontSize: 11, color: c.fg, fontWeight: 500 }}>#{s.r} · {c.label}</div>
          </div>
        </div>
      );
    })}
  </div>
);

// === Variation 2: Compact list ===
const RosterList = ({ marks, cycle }) => (
  <div style={{ padding: '4px 0' }}>
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={listTh}>#</th>
          <th style={{ ...listTh, textAlign: 'left' }}>student</th>
          <th style={listTh}>P</th>
          <th style={listTh}>A</th>
          <th style={listTh}>L</th>
          <th style={{ ...listTh, textAlign: 'right', paddingRight: 24 }}>status</th>
        </tr>
      </thead>
      <tbody>
        {IXB.map(s => {
          const c = cfgFor(marks[s.r]);
          const Btn = ({ k, label }) => (
            <button onClick={() => cycle(s.r) || ({})} onMouseDown={e => { e.preventDefault(); }} style={{
              width: 28, height: 28, borderRadius: 3, border: '1px solid',
              borderColor: marks[s.r] === k ? c.edge : 'var(--ink-200)',
              background: marks[s.r] === k ? c.bg : 'transparent',
              color: marks[s.r] === k ? c.fg : 'var(--fg-3)',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 11,
              cursor: marks[s.r] === 'leave' ? 'not-allowed' : 'pointer',
              transition: 'all var(--t-fast) var(--ease)',
            }}>{label}</button>
          );
          return (
            <tr key={s.r} style={{ borderTop: '1px solid var(--ink-100)' }}>
              <td style={{ ...listTd, color: 'var(--fg-3)', fontVariantNumeric: 'tabular-nums', paddingLeft: 24 }}>#{s.r}</td>
              <td style={{ ...listTd, textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar initials={s.i} size={26}/>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{s.n}</span>
                </div>
              </td>
              <td style={listTd}><Btn k="p" label="P"/></td>
              <td style={listTd}><Btn k="a" label="A"/></td>
              <td style={listTd}><Btn k="l" label="L"/></td>
              <td style={{ ...listTd, textAlign: 'right', paddingRight: 24 }}>
                <Pill kind={marks[s.r] === 'p' ? 'success' : marks[s.r] === 'a' ? 'danger' : marks[s.r] === 'l' ? 'warning' : 'info'}>{c.label}</Pill>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
const listTh = { padding: '12px 8px', fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-3)', textAlign: 'center', background: 'var(--paper-50)' };
const listTd = { padding: '10px 8px', fontSize: 13, textAlign: 'center' };

// === Variation 3: Seating chart ===
// Lay out 16 students into 4 rows of 4 desks. Teacher's desk up top.
const RosterSeating = ({ marks, cycle }) => {
  const layout = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16],
  ];
  return (
    <div style={{ padding: 24 }}>
      {/* Teacher's desk */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
        <div style={{ padding: '8px 24px', border: '1px dashed var(--ink-300)', borderRadius: 3, fontSize: 11, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
          Ms. Iyer · teacher's desk · whiteboard
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateRows: 'repeat(4, 1fr)', gap: 16, padding: 16, background: 'var(--paper-50)', border: '1px dashed var(--ink-200)', borderRadius: 4 }}>
        {layout.map((row, ri) => (
          <div key={ri} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, alignItems: 'stretch' }}>
            {row.map(rNum => {
              const s = IXB.find(x => x.r === rNum);
              const c = cfgFor(marks[s.r]);
              return (
                <div key={s.r} onClick={() => cycle(s.r)} style={{
                  position: 'relative',
                  padding: '14px 10px', borderRadius: 3,
                  background: c.bg, border: `1px solid ${c.edge}`,
                  textAlign: 'center', cursor: marks[s.r] === 'leave' ? 'not-allowed' : 'pointer',
                  opacity: marks[s.r] === 'leave' ? 0.6 : 1,
                  transition: 'all var(--t-fast) var(--ease)',
                  minHeight: 88,
                  display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 4,
                }}>
                  <div style={{ position: 'absolute', top: 6, left: 8, fontSize: 9, color: 'var(--fg-4)', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>#{s.r}</div>
                  <div style={{ width: 30, height: 30, borderRadius: 999, background: 'var(--paper-0)', color: 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-display)' }}>{s.i}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--fg-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>{s.n.split(' ')[0]}</div>
                  <div style={{ fontSize: 10, color: c.fg, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{c.label}</div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 11, color: 'var(--fg-3)' }}>
        <span>window side ←</span>
        <span>→ corridor side</span>
      </div>
    </div>
  );
};

const RosterNotes = () => (
  <div className="card-elev card" style={{ padding: 0 }}>
    <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--ink-100)', display: 'flex', justifyContent: 'space-between' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15 }}>period notes <span style={{ color: 'var(--fg-3)', fontWeight: 500, fontSize: 12, marginLeft: 6 }}>optional · visible to HoD</span></div>
      <button className="btn btn-ghost btn-sm">add behavior log</button>
    </div>
    <div style={{ padding: 16 }}>
      <textarea placeholder="anything HoD or parents should know? e.g. fire drill cut period short, Diya was absent for the second day, Kabir arrived 8 min late."
        style={{
          width: '100%', minHeight: 70, padding: 12, fontFamily: 'var(--font-body)', fontSize: 13,
          border: '1px solid var(--ink-200)', borderRadius: 3, resize: 'vertical', background: 'var(--paper-50)',
          color: 'var(--fg-1)', boxSizing: 'border-box',
        }}/>
    </div>
  </div>
);

Object.assign(window, { ScreenRoster });
