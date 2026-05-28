// Screen: LEAVE REQUESTS
// Combined student + staff leave queue. Calendar strip up top showing approved
// leaves as bars across 14 days. Request list below with approve/decline inline.
// Parent/Student role gets a "file new request" composer.

const ScreenLeave = ({ role }) => {
  const isComposer = role === 'parent' || role === 'student';
  const [tab, setTab] = React.useState('all');
  const [requests, setRequests] = React.useState(LEAVE_REQUESTS);
  const visible = requests.filter(l => {
    if (tab === 'all') return true;
    if (tab === 'students') return l.role === 'student';
    if (tab === 'staff') return l.role === 'staff';
    if (tab === 'mine') return l.who.startsWith('Aanya') || l.who.startsWith('Rohan');
    return true;
  });
  const pendingCount = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="stack" style={{ gap: 20 }}>
      <LeaveCalendarStrip requests={requests}/>

      <div style={{ display: 'grid', gridTemplateColumns: isComposer ? '1fr 360px' : '1fr', gap: 20 }}>
        <div className="card-elev card" style={{ padding: 0 }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>
                {isComposer ? 'your requests' : 'leave queue'}
              </h2>
              <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>
                {pendingCount} pending · 2 will impact this week's timetable
              </div>
            </div>
            <LeaveTabs tab={tab} setTab={setTab} role={role}/>
          </div>

          <div style={{ padding: 8 }}>
            {visible.map(req => (
              <LeaveRow key={req.id} req={req}
                onApprove={() => setRequests(rs => rs.map(r => r.id === req.id ? { ...r, status: 'approved' } : r))}
                onDecline={() => setRequests(rs => rs.map(r => r.id === req.id ? { ...r, status: 'declined' } : r))}
                canAct={!isComposer}/>
            ))}
            {visible.length === 0 && (
              <div style={{ padding: 32, textAlign: 'center', color: 'var(--fg-3)', fontSize: 13 }}>no leave requests in this filter.</div>
            )}
          </div>
        </div>

        {isComposer && <LeaveComposer role={role}/>}
      </div>
    </div>
  );
};

const LeaveTabs = ({ tab, setTab, role }) => {
  const tabs = role === 'parent' || role === 'student'
    ? [{ k: 'all', l: 'all' }, { k: 'mine', l: 'mine' }]
    : [{ k: 'all', l: 'all' }, { k: 'students', l: 'students' }, { k: 'staff', l: 'staff' }];
  return (
    <div style={{ display: 'inline-flex', padding: 3, background: 'var(--paper-50)', border: '1px solid var(--ink-200)', borderRadius: 999 }}>
      {tabs.map(t => (
        <button key={t.k} onClick={() => setTab(t.k)} style={{
          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 11,
          padding: '6px 12px', borderRadius: 999, cursor: 'pointer', border: 'none',
          background: tab === t.k ? 'var(--ink-900)' : 'transparent',
          color: tab === t.k ? 'var(--paper-50)' : 'var(--fg-3)',
          transition: 'all var(--t-fast) var(--ease)',
        }}>{t.l}</button>
      ))}
    </div>
  );
};

// 14-day calendar strip with approved leaves as horizontal bars.
const LeaveCalendarStrip = ({ requests }) => {
  const DAYS = 14;
  const startLabel = 'Mon, 12 May';
  // Map each request to a bar position
  // The dummy data uses dates like "Tue, 13 May" — translate to day index.
  const dayIndex = (label) => {
    const m = label.match(/(\d+) May/);
    if (!m) return null;
    const date = parseInt(m[1], 10);
    return date - 12; // anchored to 12 May = 0
  };
  const lanes = []; // each lane is an array of { from, to, req }
  const placeable = requests
    .filter(r => r.status !== 'declined')
    .map(r => ({ ...r, fromIdx: dayIndex(r.from), toIdx: dayIndex(r.to) }))
    .filter(r => r.fromIdx !== null && r.toIdx !== null && r.toIdx >= -5 && r.fromIdx < DAYS)
    .sort((a, b) => a.fromIdx - b.fromIdx);
  for (const r of placeable) {
    let placed = false;
    for (const lane of lanes) {
      if (lane.every(x => r.fromIdx > x.toIdx || r.toIdx < x.fromIdx)) {
        lane.push(r); placed = true; break;
      }
    }
    if (!placed) lanes.push([r]);
  }
  while (lanes.length < 3) lanes.push([]);

  return (
    <div className="card-elev card" style={{ padding: 0 }}>
      <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <div className="eyebrow">14-day leave map</div>
          <h3 style={{ margin: '6px 0 0', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>approved + pending leaves at a glance</h3>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 11, color: 'var(--fg-3)' }}>
          <LegendDot c="var(--accent-ink)" l="staff leave"/>
          <LegendDot c="var(--ink-700)"    l="student leave"/>
          <LegendDot c="var(--warning)"    l="pending"/>
          <LegendDot c="var(--paper-50)" border="var(--ink-200)" l="weekend"/>
        </div>
      </div>

      <div style={{ padding: '20px 24px' }}>
        {/* Day header */}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${DAYS}, 1fr)`, gap: 0, marginBottom: 8 }}>
          {Array.from({ length: DAYS }).map((_, i) => {
            const date = 12 + i;
            const dow = (i + 1) % 7; // Mon=1, ... Sun=0
            const weekend = dow === 0 || dow === 6;
            const isToday = i === 0;
            const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
            return (
              <div key={i} style={{
                textAlign: 'center', padding: '4px 0',
                fontSize: 10, color: isToday ? 'var(--accent-ink)' : weekend ? 'var(--fg-4)' : 'var(--fg-3)',
                fontWeight: isToday ? 700 : 500,
                background: weekend ? 'var(--paper-50)' : 'transparent',
                borderLeft: i === 0 ? '1px solid var(--ink-100)' : 'none',
                borderRight: '1px solid var(--ink-100)',
                fontFamily: 'var(--font-display)',
              }}>
                <div style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 9 }}>{dayNames[dow]}</div>
                <div style={{ fontSize: 13, fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>{date}</div>
              </div>
            );
          })}
        </div>

        {/* Lanes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {lanes.map((lane, li) => (
            <div key={li} style={{ position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${DAYS}, 1fr)`, height: 26 }}>
              {/* day cells (weekend tint) */}
              {Array.from({ length: DAYS }).map((_, i) => {
                const dow = (i + 1) % 7;
                const weekend = dow === 0 || dow === 6;
                return (
                  <div key={i} style={{
                    background: weekend ? 'var(--paper-50)' : 'transparent',
                    borderRight: '1px solid var(--ink-100)',
                    borderLeft: i === 0 ? '1px solid var(--ink-100)' : 'none',
                  }}/>
                );
              })}
              {/* bars */}
              {lane.map((r, bi) => {
                const from = Math.max(0, r.fromIdx);
                const to = Math.min(DAYS - 1, r.toIdx);
                const tone = r.status === 'pending' ? 'var(--warning)' : r.role === 'staff' ? 'var(--accent-ink)' : 'var(--ink-700)';
                return (
                  <div key={bi} title={`${r.who} · ${r.from} → ${r.to}`} style={{
                    position: 'absolute', top: 3, height: 20,
                    left: `${(from / DAYS) * 100}%`, width: `${((to - from + 1) / DAYS) * 100}%`,
                    background: tone, color: 'var(--paper-50)',
                    borderRadius: 3, padding: '0 8px',
                    display: 'flex', alignItems: 'center', gap: 6, overflow: 'hidden',
                    border: r.status === 'pending' ? '1px dashed var(--warning)' : 'none',
                    backgroundImage: r.status === 'pending'
                      ? 'repeating-linear-gradient(45deg, rgba(176,118,40,0.18), rgba(176,118,40,0.18) 4px, transparent 4px, transparent 8px)'
                      : 'none',
                    fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap',
                  }}>
                    <Icon name={r.role === 'staff' ? 'users' : 'user'} size={11}/>
                    <span>{r.who} <span style={{ opacity: 0.7, fontWeight: 500 }}>· {r.days}d</span></span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
const LegendDot = ({ c, l, border }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
    <span style={{ width: 10, height: 10, background: c, borderRadius: 2, border: border ? `1px solid ${border}` : 'none' }}/>
    {l}
  </span>
);

const LeaveRow = ({ req, onApprove, onDecline, canAct }) => {
  const [expanded, setExpanded] = React.useState(false);
  const tone = req.status === 'approved' ? 'success' : req.status === 'declined' ? 'danger' : 'warning';
  return (
    <div style={{
      borderBottom: '1px solid var(--ink-100)',
      background: req.status === 'pending' ? 'rgba(247,238,223,0.3)' : 'transparent',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 220px 180px 200px', gap: 16, padding: '14px 16px', alignItems: 'center' }}>
        <div>
          <div style={{ width: 36, height: 36, borderRadius: req.role === 'staff' ? 3 : 999, background: req.role === 'staff' ? 'var(--accent-soft)' : 'var(--ink-100)', color: req.role === 'staff' ? 'var(--accent-ink)' : 'var(--ink-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontFamily: 'var(--font-display)', fontSize: 12 }}>
            {req.who.split(' ').map(w => w[0]).slice(0,2).join('')}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-1)' }}>{req.who}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>
            <Pill kind={req.role === 'staff' ? 'accent' : 'neutral'}>{req.role}</Pill>
            <span style={{ marginInline: 8, color: 'var(--ink-200)' }}>·</span>
            {req.cls}
            <span style={{ marginInline: 8, color: 'var(--ink-200)' }}>·</span>
            filed {req.filed} by {req.filedBy}
          </div>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: 'var(--fg-1)' }}>{req.from} → {req.to}</div>
          <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>{req.days} day{req.days > 1 ? 's' : ''} · {req.type}</div>
        </div>

        <div>
          <Pill kind={tone}>{req.status}</Pill>
          {req.impact && <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 6 }}>{req.impact}</div>}
          {req.attachment && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6, fontSize: 11, color: 'var(--accent-ink)', fontWeight: 500 }}>
              <Icon name="paperclip" size={11}/> {req.attachment}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
          {canAct && req.status === 'pending' && (
            <>
              <button className="btn btn-secondary btn-sm" onClick={onDecline}>decline</button>
              <button className="btn btn-primary btn-sm" onClick={onApprove}>approve</button>
            </>
          )}
          {(req.status !== 'pending' || !canAct) && (
            <button className="btn btn-ghost btn-sm" onClick={() => setExpanded(e => !e)}>
              {expanded ? 'less' : 'details'} <Icon name={expanded ? 'arrow-down' : 'chevron-right'} size={11}/>
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div style={{ padding: '0 16px 16px 72px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <div className="eyebrow">reason given</div>
            <div style={{ fontSize: 13, color: 'var(--fg-2)', marginTop: 6, padding: '8px 12px', background: 'var(--paper-50)', border: '1px solid var(--ink-100)', borderRadius: 3, fontStyle: 'italic' }}>"{req.reason}"</div>
          </div>
          <div>
            <div className="eyebrow">audit trail</div>
            <ul style={{ margin: '6px 0 0', paddingLeft: 16, fontSize: 12, color: 'var(--fg-3)', lineHeight: 1.7 }}>
              <li>filed {req.filed} by {req.filedBy}</li>
              {req.status === 'approved' && <li>approved by Ms. Iyer (HoD)</li>}
              {req.status === 'declined' && <li>declined by Ms. Iyer · {req.note || 'no note'}</li>}
              {req.impact && <li>{req.impact}</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const LeaveComposer = ({ role }) => (
  <div className="card-elev card" style={{ padding: 0, position: 'sticky', top: 90, alignSelf: 'start' }}>
    <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--ink-100)' }}>
      <div className="eyebrow">new request</div>
      <h3 style={{ margin: '6px 0 0', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em' }}>
        {role === 'parent' ? "file leave for your ward" : "request leave"}
      </h3>
    </div>
    <div style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {role === 'parent' && (
        <div>
          <label className="field-label">child</label>
          <select className="select">
            <option>Aanya Sharma · IX-B</option>
            <option>Vivaan Sharma · VI-A</option>
          </select>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div>
          <label className="field-label">from</label>
          <input className="input" defaultValue="Wed, 14 May"/>
        </div>
        <div>
          <label className="field-label">to</label>
          <input className="input" defaultValue="Thu, 15 May"/>
        </div>
      </div>
      <div>
        <label className="field-label">type</label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {['sick', 'personal', 'planned'].map((t, i) => (
            <button key={t} style={{
              padding: '8px 10px', borderRadius: 3, fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-display)',
              border: '1px solid var(--ink-200)', cursor: 'pointer',
              background: i === 0 ? 'var(--ink-900)' : 'var(--paper-0)',
              color: i === 0 ? 'var(--paper-50)' : 'var(--ink-900)',
            }}>{t}</button>
          ))}
        </div>
      </div>
      <div>
        <label className="field-label">reason</label>
        <textarea className="input" rows="3" defaultValue="Family wedding in Pune — already informed Ms. Iyer verbally."
          style={{ resize: 'vertical' }}/>
      </div>
      <div>
        <label className="field-label">attachment <span style={{ textTransform: 'none', letterSpacing: 0, color: 'var(--fg-4)', fontWeight: 500 }}>· optional</span></label>
        <button className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
          <Icon name="paperclip" size={13}/> attach medical certificate
        </button>
      </div>
      <div style={{ padding: 12, borderRadius: 3, background: 'var(--info-soft)', fontSize: 11, color: 'var(--info)', lineHeight: 1.5 }}>
        <strong>impact preview:</strong> Aanya will miss Wed-Thu — Physics (3 periods), Hindi (2), Math (2). Class teacher Ms. Iyer will be notified on approval.
      </div>
      <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
        <Icon name="send" size={13}/> submit for approval
      </button>
    </div>
  </div>
);

Object.assign(window, { ScreenLeave });
