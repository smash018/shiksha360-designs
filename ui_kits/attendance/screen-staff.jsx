// Screen: STAFF LOG
// Clock-in/out log + the novel "substitute matcher" — click an absent staff row,
// the right panel populates with ranked substitute candidates.

const ScreenStaff = ({ role }) => {
  const absentStaff = STAFF.filter(s => s.state === 'absent' || s.state === 'leave');
  const [selected, setSelected] = React.useState(absentStaff[0]?.id || null);
  return (
    <div className="stack" style={{ gap: 20 }}>
      <StaffSummaryStrip/>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20 }}>
        <StaffClockTable selected={selected} setSelected={setSelected}/>
        <SubMatcher targetId={selected}/>
      </div>
    </div>
  );
};

const StaffSummaryStrip = () => {
  const totals = { total: STAFF.length, inn: STAFF.filter(s => s.state === 'in').length, late: STAFF.filter(s => s.state === 'late').length, off: STAFF.filter(s => s.state === 'leave' || s.state === 'absent').length };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
      <SummaryTile l="staff in"    n={totals.inn}   sub={`of ${totals.total} expected today`} tone="success"/>
      <SummaryTile l="late"        n={totals.late}  sub="arrived after 7:45" tone="warning"/>
      <SummaryTile l="on leave"    n={STAFF.filter(s => s.state === 'leave').length}  sub="approved leaves" tone="info"/>
      <SummaryTile l="unscheduled" n={STAFF.filter(s => s.state === 'absent').length} sub="no leave filed · needs sub" tone="danger"/>
    </div>
  );
};

const SummaryTile = ({ l, n, sub, tone }) => {
  const c = { success: 'var(--success)', warning: 'var(--warning)', danger: 'var(--danger)', info: 'var(--info)' }[tone];
  return (
    <div className="card-elev card" style={{ padding: 18 }}>
      <div className="eyebrow">{l}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, color: 'var(--ink-900)', letterSpacing: '-0.02em', marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: c }}/>
        <span style={{ fontSize: 11, color: 'var(--fg-3)' }}>{sub}</span>
      </div>
    </div>
  );
};

const StaffClockTable = ({ selected, setSelected }) => (
  <div className="card-elev card" style={{ padding: 0 }}>
    <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <div>
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>staff clock-in log</h2>
        <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>click an absent row to see substitute matches →</div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn btn-secondary btn-sm">filter dept</button>
        <button className="btn btn-secondary btn-sm">export · csv</button>
      </div>
    </div>
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th style={th}>staff</th>
          <th style={th}>dept / subject</th>
          <th style={th}>clock in</th>
          <th style={th}>status</th>
          <th style={th}>note</th>
          <th style={{ ...th, paddingRight: 24 }}></th>
        </tr>
      </thead>
      <tbody>
        {STAFF.map(s => {
          const tone = s.state === 'in' ? 'success' : s.state === 'late' ? 'warning' : s.state === 'leave' ? 'info' : 'danger';
          const label = { in: 'clocked in', late: 'late', leave: 'on leave', absent: 'no-show' }[s.state];
          const isActionable = s.state === 'absent' || s.state === 'leave';
          return (
            <tr key={s.id} onClick={() => isActionable && setSelected(s.id)} style={{
              borderTop: '1px solid var(--ink-100)',
              cursor: isActionable ? 'pointer' : 'default',
              background: selected === s.id ? 'var(--accent-soft)' : 'transparent',
              transition: 'background var(--t-fast) var(--ease)',
            }}>
              <td style={{ ...td, paddingLeft: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar initials={s.n.split(' ').map(w => w[0]).slice(0,2).join('')} size={28}/>
                  <span style={{ fontWeight: 600, color: 'var(--fg-1)' }}>{s.n}</span>
                </div>
              </td>
              <td style={td}>{s.s}</td>
              <td style={{ ...td, fontVariantNumeric: 'tabular-nums', color: s.in ? 'var(--fg-1)' : 'var(--fg-4)' }}>{s.in || '—'}</td>
              <td style={td}><Pill kind={tone}>{label}</Pill></td>
              <td style={{ ...td, color: 'var(--fg-3)' }}>{s.sub || '—'}</td>
              <td style={{ ...td, textAlign: 'right', paddingRight: 24 }}>
                {isActionable && <span style={{ fontSize: 11, color: 'var(--accent-ink)', fontWeight: 600 }}>{selected === s.id ? '· selected' : 'assign sub →'}</span>}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

const th = { padding: '12px 16px', textAlign: 'left', fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--fg-3)', background: 'var(--paper-50)' };
const td = { padding: '14px 16px', fontSize: 13, color: 'var(--fg-2)' };

const SubMatcher = ({ targetId }) => {
  const target = STAFF.find(s => s.id === targetId);
  const [assigned, setAssigned] = React.useState({});
  if (!target) return <div className="card-elev card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 320, color: 'var(--fg-3)', fontSize: 13 }}>select an absent staff member to see substitute matches</div>;
  return (
    <div className="card-elev card" style={{ padding: 0, position: 'sticky', top: 90 }}>
      <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--ink-100)' }}>
        <div className="eyebrow">substitute matcher</div>
        <h3 style={{ margin: '6px 0 0', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>cover for {target.n}</h3>
        <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>{target.s} · {target.state === 'leave' ? 'on approved leave' : 'no leave filed'}</div>
      </div>

      <div style={{ padding: 16 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>affected periods today</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
          {[
            { p: 'P2', c: 'XI-Sci · room L-3' },
            { p: 'P4', c: 'IX-A · room 204' },
            { p: 'P5', c: 'X-A · room 207' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 3, background: 'var(--paper-50)', border: '1px solid var(--ink-100)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 11, padding: '2px 6px', borderRadius: 2, background: 'var(--ink-900)', color: 'var(--paper-50)' }}>{row.p}</span>
                <span style={{ fontSize: 12, color: 'var(--fg-1)' }}>{row.c}</span>
              </div>
              {assigned[row.p] ? (
                <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--success)' }}>✓ {assigned[row.p]}</span>
              ) : (
                <span style={{ fontSize: 11, color: 'var(--fg-3)' }}>unassigned</span>
              )}
            </div>
          ))}
        </div>

        <div className="eyebrow" style={{ marginBottom: 10 }}>ranked candidates</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {SUBSTITUTES.sort((a, b) => b.match - a.match).map(s => (
            <SubCard key={s.id} sub={s}
              onAssign={p => setAssigned(a => ({ ...a, [p]: s.n }))} />
          ))}
        </div>

        <button className="btn btn-primary" style={{ width: '100%', marginTop: 16, justifyContent: 'center' }}>
          notify all assigned · 1 click
        </button>
      </div>
    </div>
  );
};

const SubCard = ({ sub, onAssign }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{
      padding: '12px 14px', borderRadius: 3,
      background: sub.recommended ? 'var(--accent-soft)' : 'var(--paper-50)',
      border: `1px solid ${sub.recommended ? '#c7d2e0' : 'var(--ink-100)'}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar initials={sub.n.split(' ').map(w => w[0]).slice(0,2).join('')} size={32}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{sub.n}</span>
            {sub.recommended && <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--accent-ink)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>top match</span>}
          </div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 1 }}>{sub.s} · {sub.free.length} free periods · {sub.load} this week</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--ink-900)', fontVariantNumeric: 'tabular-nums' }}>{Math.round(sub.match * 100)}<span style={{ fontSize: 11, color: 'var(--fg-3)', fontWeight: 500 }}>%</span></div>
          <div style={{ fontSize: 9, fontWeight: 600, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>match</div>
        </div>
      </div>

      {/* Match breakdown bars */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 10 }}>
        {[
          { l: 'subject', v: Math.min(1, sub.match + 0.05) },
          { l: 'free',    v: Math.min(1, sub.free.length / 5) },
          { l: 'load',    v: 1 - sub.load / 12 },
        ].map(b => (
          <div key={b.l}>
            <div style={{ height: 3, borderRadius: 999, background: 'var(--ink-100)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${b.v * 100}%`, background: 'var(--accent-ink)' }}/>
            </div>
            <div style={{ fontSize: 9, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginTop: 4 }}>{b.l}</div>
          </div>
        ))}
      </div>

      {/* Assign actions */}
      <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {sub.free.map(p => (
          <button key={p} onClick={() => onAssign(p)} style={{
            fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 11,
            padding: '5px 9px', borderRadius: 2,
            background: 'var(--paper-0)', color: 'var(--ink-900)',
            border: '1px solid var(--ink-300)', cursor: 'pointer',
            transition: 'all var(--t-fast) var(--ease)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--ink-900)'; e.currentTarget.style.color = 'var(--paper-50)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--paper-0)'; e.currentTarget.style.color = 'var(--ink-900)'; }}>
            assign {p}
          </button>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { ScreenStaff });
