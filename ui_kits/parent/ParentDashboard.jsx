// Parent-specific components

const PARENT_NAV = [
  { key: 'overview', icon: 'home', label: 'overview' },
  { key: 'progress', icon: 'trending-up', label: 'progress' },
  { key: 'fees', icon: 'receipt', label: 'fees', badge: '2' },
  { key: 'messages', icon: 'message-square', label: 'messages', badge: '4' },
  { divider: true },
  { group: 'school life' },
  { key: 'calendar', icon: 'calendar', label: 'calendar' },
  { key: 'circulars', icon: 'file-text', label: 'circulars' },
  { key: 'profile', icon: 'user', label: 'profile' },
];

// Child switcher — parents may have multiple wards
const ChildSwitcher = ({ children, active, onChange }) => (
  <div style={{
    display: 'flex', gap: 8, marginBottom: 24,
    padding: 6, background: 'var(--paper-0)', border: '1px solid var(--ink-100)',
    borderRadius: 999, width: 'fit-content'
  }}>
    {children.map(c => (
      <div key={c.id}
           onClick={() => onChange(c.id)}
           style={{
             display: 'flex', alignItems: 'center', gap: 10,
             padding: '6px 14px 6px 6px', borderRadius: 999, cursor: 'pointer',
             background: active === c.id ? 'var(--ink-900)' : 'transparent',
             color: active === c.id ? 'var(--paper-50)' : 'var(--fg-2)',
             transition: 'all var(--t-fast) var(--ease)',
           }}>
        <div style={{
          width: 28, height: 28, borderRadius: 999,
          background: active === c.id ? 'var(--paper-50)' : 'var(--ink-700)',
          color: active === c.id ? 'var(--ink-900)' : 'var(--paper-50)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 11, fontWeight: 600, fontFamily: 'var(--font-display)',
        }}>{c.initials}</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</div>
          <div style={{ fontSize: 10, opacity: 0.7 }}>{c.grade}</div>
        </div>
      </div>
    ))}
  </div>
);

// Weekly digest — the parent's headline view
const WeeklyDigest = () => (
  <div className="card-elev card" style={{ padding: 28 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
      <div>
        <div className="eyebrow">aanya's week · 6 may → 12 may</div>
        <h2 style={{ margin: '8px 0 6px', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 26, letterSpacing: '-0.015em' }}>a quiet, steady week.</h2>
        <div style={{ fontSize: 14, color: 'var(--fg-2)' }}>One late mark, one improved Hindi essay, one fee due Friday.</div>
      </div>
      <button className="btn btn-secondary btn-sm"><Icon name="download" size={14}/>save as PDF</button>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
      <BigStat v="82" unit="%" label="attendance" trend="+2 vs last week" positive/>
      <BigStat v="3 / 4" label="homework done" trend="1 due tonight"/>
      <BigStat v="85.2" label="term average" trend="+0.8 vs mid-term" positive/>
      <BigStat v="₹12,400" label="fee due" trend="by Fri, 17 May" warning/>
    </div>
  </div>
);

const BigStat = ({ v, unit, label, trend, positive, warning }) => (
  <div style={{
    padding: 18, borderRadius: 4,
    background: 'var(--paper-50)',
    border: '1px solid var(--ink-100)',
  }}>
    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em', color: 'var(--ink-900)', fontVariantNumeric: 'tabular-nums' }}>
      {v}{unit && <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg-3)' }}>{unit}</span>}
    </div>
    <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 4, letterSpacing: '0.03em' }}>{label}</div>
    <div style={{ fontSize: 11, marginTop: 6, color: positive ? 'var(--success)' : warning ? 'var(--warning)' : 'var(--fg-3)' }}>{trend}</div>
  </div>
);

// Attendance calendar — month view, compact
const AttendanceCalendar = () => {
  const days = Array.from({ length: 35 }, (_, i) => {
    const d = i - 2; // start offset
    const states = { 4: 'p', 5: 'p', 6: 'p', 7: 'p', 8: 'p', 11: 'p', 12: 'p', 13: 'p', 14: 'l', 15: 'p', 18: 'p', 19: 'p', 20: 'a', 21: 'p', 22: 'p', 25: 'p', 26: 'p', 27: 'p', 28: 'p', 29: 'p' };
    if (d < 1 || d > 31) return { empty: true };
    return { d, state: states[d] };
  });
  return (
    <div className="card-elev card">
      <SectionHeader title="attendance this month" action={<a style={{ fontSize: 13 }}>full history →</a>}/>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {['M','T','W','T','F','S','S'].map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', color: 'var(--fg-3)', padding: '4px 0' }}>{d}</div>
        ))}
        {days.map((c, i) => (
          <div key={i} style={{
            aspectRatio: 1, borderRadius: 2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12, fontWeight: 500,
            color: c.empty ? 'transparent' : c.state === 'p' ? 'var(--success)' : c.state === 'a' ? 'var(--danger)' : c.state === 'l' ? 'var(--warning)' : 'var(--fg-3)',
            background: c.empty ? 'transparent' : !c.state ? 'transparent' : c.state === 'p' ? 'var(--success-soft)' : c.state === 'a' ? 'var(--danger-soft)' : 'var(--warning-soft)',
            border: c.empty ? 'none' : !c.state ? '1px dashed var(--ink-100)' : 'none',
          }}>
            {c.empty ? '' : c.d}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 14, marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--ink-100)', fontSize: 11, color: 'var(--fg-3)' }}>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--success-soft)' }}/>present (18)</span>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--warning-soft)' }}/>late (1)</span>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--danger-soft)' }}/>absent (1)</span>
      </div>
    </div>
  );
};

// Teacher threads (one per subject)
const TeacherThreads = () => {
  const [active, setActive] = React.useState('iyer');
  const threads = {
    iyer: { who: 'Ms. Iyer', subject: 'Physics', avatar: 'MI', preview: 'Lovely lab report on refraction…', messages: [
      { from: 'teacher', t: 'Mon 8:30am', m: 'Lovely lab report on refraction — see my note on page 3. Aanya is grasping the concepts well.' },
      { from: 'parent', t: 'Mon 9:12am', m: 'Thank you, Ms. Iyer. She mentioned the diffraction follow-up — should we get any extra reading material?' },
      { from: 'teacher', t: 'Mon 11:40am', m: 'Not strictly needed, but the NCERT chapter 10 supplementary would help. I\'ll share a PDF later today.' },
    ] },
    rao: { who: 'Mr. Rao', subject: 'Mathematics', avatar: 'MR', preview: 'Strong improvement in algebra…' },
    joshi: { who: 'Ms. Joshi', subject: 'Hindi', avatar: 'MJ', preview: 'Reminder: chapter 4 summary…' },
    banerjee: { who: 'Mr. Banerjee', subject: 'Social Studies', avatar: 'MB', preview: 'Map test results attached…' },
  };
  const t = threads[active];
  return (
    <div className="card-elev card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid var(--ink-100)' }}>
        <SectionHeader title="messages from teachers"/>
        <div style={{ fontSize: 12, color: 'var(--fg-3)' }}>one calm thread per subject · no group chats</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', height: 360 }}>
        <div style={{ borderRight: '1px solid var(--ink-100)', overflow: 'auto' }}>
          {Object.entries(threads).map(([k, th]) => (
            <div key={k} onClick={() => setActive(k)} style={{
              display: 'flex', gap: 10, padding: '12px 14px', cursor: 'pointer',
              background: active === k ? 'var(--accent-soft)' : 'transparent',
              borderBottom: '1px solid var(--ink-100)',
              transition: 'background var(--t-fast) var(--ease)',
            }}>
              <Avatar initials={th.avatar} size={32}/>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{th.who}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 1 }}>{th.subject}</div>
                <div style={{ fontSize: 12, color: 'var(--fg-2)', marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{th.preview}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, padding: '18px 20px', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(t.messages || []).map((m, i) => (
              <div key={i} style={{
                alignSelf: m.from === 'parent' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
              }}>
                <div style={{
                  padding: '10px 14px', borderRadius: 4,
                  background: m.from === 'parent' ? 'var(--ink-900)' : 'var(--paper-50)',
                  color: m.from === 'parent' ? 'var(--paper-50)' : 'var(--fg-1)',
                  fontSize: 13, lineHeight: 1.5,
                  border: m.from === 'teacher' ? '1px solid var(--ink-100)' : 'none',
                }}>{m.m}</div>
                <div style={{ fontSize: 10, color: 'var(--fg-3)', marginTop: 4, textAlign: m.from === 'parent' ? 'right' : 'left' }}>{m.t}</div>
              </div>
            ))}
            {!t.messages && <div style={{ color: 'var(--fg-3)', fontSize: 13, textAlign: 'center', marginTop: 80 }}>open this thread to view messages</div>}
          </div>
          <div style={{ borderTop: '1px solid var(--ink-100)', padding: 14, display: 'flex', gap: 8 }}>
            <input className="input" placeholder={`message ${t.who}…`} style={{ fontSize: 13 }}/>
            <button className="btn btn-primary btn-sm" style={{ padding: '8px 12px' }}><Icon name="send" size={14}/></button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Fees timeline
const FeesTimeline = () => (
  <div className="card-elev card">
    <SectionHeader title="fees" action={<button className="btn btn-primary btn-sm">pay ₹12,400 →</button>}/>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {[
        { l: 'Term II Tuition', amt: '₹12,400', due: 'Fri, 17 May', state: 'due', urgent: true },
        { l: 'Library Fee', amt: '₹800', due: 'Fri, 17 May', state: 'due' },
        { l: 'Term I Tuition', amt: '₹12,400', due: 'Paid · 12 Jan', state: 'paid' },
        { l: 'Bus (Apr–Jun)', amt: '₹4,500', due: 'Paid · 3 Apr', state: 'paid' },
        { l: 'Annual Activity', amt: '₹2,200', due: 'Paid · 12 Jan', state: 'paid' },
      ].map((f, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 14, alignItems: 'center',
          padding: '12px 14px', borderRadius: 3,
          background: f.urgent ? 'var(--warning-soft)' : 'var(--paper-50)',
          border: f.urgent ? '1px solid rgba(176,118,40,0.2)' : '1px solid var(--ink-100)',
        }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-1)' }}>{f.l}</div>
            <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{f.due}</div>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--fg-1)', fontVariantNumeric: 'tabular-nums' }}>{f.amt}</div>
          {f.state === 'due' ? <Pill kind={f.urgent ? 'warning' : 'neutral'}>due</Pill> : <Pill kind="success">paid</Pill>}
          <button className="btn btn-ghost btn-sm" style={{ padding: 4 }}><Icon name="download" size={14}/></button>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { PARENT_NAV, ChildSwitcher, WeeklyDigest, AttendanceCalendar, TeacherThreads, FeesTimeline });
