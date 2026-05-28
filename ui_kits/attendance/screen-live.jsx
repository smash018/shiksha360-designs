// Screen: LIVE NOW
// Novel "school-wide pulse" — admin view of every class right now, with progress bars,
// a presence donut, and a period timeline showing what's marked/unmarked.

const ScreenLive = ({ role }) => {
  const totalStudents = CLASSES.reduce((a, c) => a + c.total, 0);
  const totalPresent  = CLASSES.reduce((a, c) => a + c.present, 0);
  const pct = Math.round((totalPresent / totalStudents) * 100);
  const marked  = CLASSES.filter(c => c.status === 'marked').length;
  const live    = CLASSES.filter(c => c.status === 'live').length;
  const pending = CLASSES.filter(c => c.status === 'pending').length;

  return (
    <div className="stack" style={{ gap: 20 }}>
      {/* Hero pulse */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 20 }}>
        <PulseCard pct={pct} present={totalPresent} total={totalStudents}/>
        <PeriodTimeline/>
      </div>

      {/* Class grid */}
      <div className="card-elev card" style={{ padding: 0 }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>every class · right now</h2>
            <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>
              <span style={{ color: 'var(--success)' }}>● {marked} marked</span>
              <span style={{ marginInline: 10, color: 'var(--ink-200)' }}>·</span>
              <span style={{ color: 'var(--warning)' }}>● {live} live</span>
              <span style={{ marginInline: 10, color: 'var(--ink-200)' }}>·</span>
              <span style={{ color: 'var(--fg-3)' }}>○ {pending} pending</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm">filter</button>
            <button className="btn btn-secondary btn-sm">nudge unmarked</button>
          </div>
        </div>
        <div style={{ padding: 20, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {CLASSES.map(c => <ClassPulseTile key={c.id} cls={c}/>)}
        </div>
      </div>

      {/* Quick callouts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <FlaggedToday/>
        <SubsAssignedToday/>
      </div>
    </div>
  );
};

const PulseCard = ({ pct, present, total }) => {
  const r = 56;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  return (
    <div className="card-elev card" style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
      <div style={{ position: 'relative', width: 132, height: 132, flexShrink: 0 }}>
        <svg viewBox="0 0 132 132" width="132" height="132">
          <circle cx="66" cy="66" r={r} fill="none" stroke="var(--ink-100)" strokeWidth="10"/>
          <circle cx="66" cy="66" r={r} fill="none" stroke="var(--accent-ink)" strokeWidth="10"
                  strokeDasharray={`${dash} ${c - dash}`} strokeDashoffset={c * 0.25}
                  transform="rotate(-90 66 66)" strokeLinecap="round"
                  style={{ transition: 'stroke-dasharray var(--t-slow) var(--ease)' }}/>
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 30, color: 'var(--ink-900)', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{pct}%</div>
          <div style={{ fontSize: 10, color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>present</div>
        </div>
      </div>
      <div style={{ minWidth: 0 }}>
        <div className="eyebrow">school pulse</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', color: 'var(--ink-900)', marginTop: 4, lineHeight: 1.2 }}>
          {present} of {total} in
        </div>
        <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4, lineHeight: 1.5 }}>
          <span style={{ color: 'var(--success)', fontWeight: 600 }}>+2%</span> vs same time yesterday<br/>
          3 unscheduled absences need a call
        </div>
      </div>
    </div>
  );
};

const PeriodTimeline = () => (
  <div className="card-elev card" style={{ padding: 0 }}>
    <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
      <div>
        <div className="eyebrow">today's marking</div>
        <h3 style={{ margin: '6px 0 0', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>period by period</h3>
      </div>
      <div style={{ fontSize: 12, color: 'var(--fg-3)' }}>now · 8:42am</div>
    </div>
    <div style={{ padding: 20 }}>
      <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
        {PERIODS.map(p => {
          const state = p.state;
          const fill = state === 'done' ? 'var(--success)' : state === 'now' ? 'var(--warning)' : 'var(--ink-200)';
          return (
            <div key={p.id} style={{ position: 'relative' }}>
              <div style={{ height: 6, borderRadius: 999, background: 'var(--ink-100)', overflow: 'hidden' }}>
                <div style={{ height: '100%', background: fill, width: state === 'done' ? '100%' : state === 'now' ? '55%' : '0%' }}/>
              </div>
              <div style={{ marginTop: 10 }}>
                <div className="eyebrow" style={{ fontSize: 9 }}>P{p.id} · {p.t}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: state === 'next' ? 'var(--fg-3)' : 'var(--ink-900)', marginTop: 4 }}>{p.n}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>{p.s || '—'}</div>
                {state === 'now' && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 8, padding: '2px 7px', borderRadius: 999, background: 'var(--warning-soft)', color: 'var(--warning)', fontSize: 10, fontWeight: 600 }}>
                    <span style={{ width: 5, height: 5, borderRadius: 999, background: 'var(--warning)', animation: 'pulse 1.4s var(--ease) infinite' }}/>
                    live
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
    <style>{`@keyframes pulse { 0%,100% { opacity: 1 } 50% { opacity: 0.3 } }`}</style>
  </div>
);

const ClassPulseTile = ({ cls }) => {
  const pct = Math.round((cls.present / cls.total) * 100);
  const tone = cls.status === 'live'
    ? { bg: 'var(--warning-soft)', edge: '#e6d6b7', fg: 'var(--warning)' }
    : cls.status === 'pending'
    ? { bg: 'var(--paper-50)', edge: 'var(--ink-200)', fg: 'var(--fg-3)' }
    : { bg: 'var(--paper-0)',  edge: 'var(--ink-100)', fg: 'var(--success)' };
  return (
    <div style={{
      padding: 14, borderRadius: 3, border: `1px solid ${tone.edge}`, background: tone.bg,
      cursor: 'pointer', transition: 'all var(--t-fast) var(--ease)',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--ink-900)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = tone.edge}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--ink-900)' }}>{cls.name}</div>
        <div style={{ fontSize: 11, color: tone.fg, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{cls.status}</div>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 26, marginTop: 8, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.01em', color: 'var(--ink-900)' }}>
        {cls.present}<span style={{ color: 'var(--fg-3)', fontSize: 14, fontWeight: 500 }}>/{cls.total}</span>
      </div>
      <div style={{ height: 4, borderRadius: 999, background: 'var(--ink-100)', overflow: 'hidden', marginTop: 8 }}>
        <div style={{ height: '100%', width: `${pct}%`, background: tone.fg, transition: 'width var(--t-slow) var(--ease)' }}/>
      </div>
      <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>{pct}% present</div>
    </div>
  );
};

const FlaggedToday = () => (
  <div className="card-elev card">
    <SectionHeader title="needs a call"
      action={<button className="btn btn-ghost btn-sm">all alerts <Icon name="arrow-right" size={12}/></button>}/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {ABSENCES_TODAY.filter(a => a.status !== 'ack').slice(0, 3).map(a => (
        <div key={a.id} style={{
          display: 'flex', gap: 12, padding: '12px 14px', borderRadius: 3,
          background: a.status === 'escalate' ? 'var(--danger-soft)' : 'var(--paper-50)',
          border: `1px solid ${a.status === 'escalate' ? '#e5cdc7' : 'var(--ink-100)'}`, alignItems: 'center'
        }}>
          <Avatar initials={a.s.split(' ').map(w => w[0]).slice(0,2).join('')} size={32}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{a.s} <span style={{ color: 'var(--fg-3)', fontWeight: 500 }}>· {a.cls} #{a.r}</span></div>
            <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>flagged {a.when} · {a.contact}</div>
          </div>
          {a.status === 'escalate' ? <Pill kind="danger">escalated</Pill> : <Pill kind="warning">no response</Pill>}
        </div>
      ))}
    </div>
  </div>
);

const SubsAssignedToday = () => (
  <div className="card-elev card">
    <SectionHeader title="substitutes today"
      action={<button className="btn btn-ghost btn-sm">staff log <Icon name="arrow-right" size={12}/></button>}/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {[
        { absent: 'Mrs. D\u2019Souza', sub: 'Ms. Pillai',  cls: 'XI-Sci · P2',  s: 'English → Biology cover' },
        { absent: 'Mrs. D\u2019Souza', sub: 'Mr. Khanna',  cls: 'IX-A · P4',    s: 'study period' },
        { absent: 'Mr. Verma',          sub: 'Mr. Rao',     cls: 'X-B · P3',     s: 'auto-suggested' },
      ].map((r, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 14px', borderRadius: 3, background: 'var(--paper-50)', border: '1px solid var(--ink-100)', alignItems: 'center' }}>
          <div style={{ width: 32, height: 32, borderRadius: 3, background: 'var(--accent-soft)', color: 'var(--accent-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="users" size={14}/>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{r.sub} <span style={{ color: 'var(--fg-3)', fontWeight: 500 }}>covers</span> {r.absent}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{r.cls} · {r.s}</div>
          </div>
          <Pill kind="success">confirmed</Pill>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { ScreenLive });
