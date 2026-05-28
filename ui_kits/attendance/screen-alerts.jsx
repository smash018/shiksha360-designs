// Screen: ABSENCE ALERTS
// Admin/Teacher view of today's unscheduled absences. Each row has the alert state,
// parent contact, response (if any), and escalation actions.

const ScreenAlerts = ({ role }) => {
  const [responses, setResponses] = React.useState(() => {
    const r = {};
    ABSENCES_TODAY.forEach(a => { r[a.id] = a; });
    return r;
  });
  return (
    <div className="stack" style={{ gap: 20 }}>
      <AlertsStrip rows={Object.values(responses)}/>
      <div className="card-elev card" style={{ padding: 0 }}>
        <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--ink-100)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.01em' }}>unscheduled absences · today</h2>
            <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4 }}>students marked absent today with no leave on file · auto-alert sent at 8:30am</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm">filter</button>
            <button className="btn btn-secondary btn-sm">resend all alerts</button>
            <button className="btn btn-primary btn-sm">escalate stale</button>
          </div>
        </div>
        <div style={{ padding: 8 }}>
          {Object.values(responses).map(a => (
            <AlertCard key={a.id} a={a}
              onAck={() => setResponses(r => ({ ...r, [a.id]: { ...r[a.id], status: 'ack', reason: r[a.id].reason || 'parent reached, kid is unwell' } }))}
              onEscalate={() => setResponses(r => ({ ...r, [a.id]: { ...r[a.id], status: 'escalate' } }))}/>
          ))}
        </div>
      </div>

      <EscalationLadder/>
    </div>
  );
};

const AlertsStrip = ({ rows }) => {
  const buckets = {
    alert: rows.filter(r => r.status === 'alert').length,
    ack: rows.filter(r => r.status === 'ack').length,
    escalate: rows.filter(r => r.status === 'escalate').length,
  };
  return (
    <div className="card-elev card" style={{ padding: 0 }}>
      <div style={{ padding: '18px 24px', display: 'grid', gridTemplateColumns: '180px 1fr', gap: 32, alignItems: 'center' }}>
        <div>
          <div className="eyebrow">today's flow</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, color: 'var(--ink-900)', letterSpacing: '-0.02em', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{rows.length}<span style={{ color: 'var(--fg-3)', fontSize: 14, fontWeight: 500 }}> absences flagged</span></div>
        </div>
        {/* Horizontal stepper */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {[
            { l: 'detected',  v: rows.length, c: 'var(--ink-900)',    sub: 'period 1 sweep' },
            { l: 'alerted',   v: rows.length, c: 'var(--warning)',    sub: 'sms + push to parent' },
            { l: 'acknowledged', v: buckets.ack, c: 'var(--success)', sub: 'parent responded' },
            { l: 'escalated', v: buckets.escalate, c: 'var(--danger)', sub: 'to HoD / counselor' },
          ].map((s, i, arr) => (
            <div key={s.l} style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 24, height: 24, borderRadius: 999, background: s.c, color: 'var(--paper-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 700 }}>{s.v}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13 }}>{s.l}</div>
                  <div style={{ fontSize: 11, color: 'var(--fg-3)' }}>{s.sub}</div>
                </div>
              </div>
              {i < arr.length - 1 && (
                <div style={{ position: 'absolute', right: -6, top: 11, color: 'var(--ink-300)' }}><Icon name="chevron-right" size={12}/></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AlertCard = ({ a, onAck, onEscalate }) => {
  const toneEdge = a.status === 'escalate' ? '#e5cdc7' : a.status === 'ack' ? '#c9e0d2' : '#e6d6b7';
  const toneBg   = a.status === 'escalate' ? 'var(--danger-soft)' : a.status === 'ack' ? 'var(--success-soft)' : 'var(--warning-soft)';
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '40px 1fr 200px 240px 160px',
      alignItems: 'center', gap: 16, padding: '14px 16px',
      borderBottom: '1px solid var(--ink-100)',
      background: a.status === 'escalate' ? 'rgba(245,228,224,0.4)' : 'transparent',
    }}>
      <div style={{ position: 'relative' }}>
        <Avatar initials={a.s.split(' ').map(w => w[0]).slice(0,2).join('')} size={36}/>
        {a.status === 'escalate' && (
          <div style={{ position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderRadius: 999, background: 'var(--danger)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--paper-50)' }}>
            <Icon name="flag" size={7}/>
          </div>
        )}
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg-1)' }}>{a.s} <span style={{ color: 'var(--fg-3)', fontWeight: 500 }}>· {a.cls} · roll #{a.r}</span></div>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 2 }}>marked absent at {a.when} · {a.contact}</div>
      </div>

      <div>
        <div className="eyebrow" style={{ marginBottom: 4 }}>parent response</div>
        {a.reason ? (
          <div style={{ fontSize: 12, color: 'var(--fg-2)', fontStyle: 'italic', padding: '6px 10px', borderRadius: 3, background: 'var(--paper-50)', border: '1px solid var(--ink-100)' }}>
            "{a.reason}"
          </div>
        ) : (
          <div style={{ fontSize: 12, color: 'var(--fg-4)', fontStyle: 'italic' }}>awaiting reply…</div>
        )}
      </div>

      <div>
        <Pill kind={a.status === 'escalate' ? 'danger' : a.status === 'ack' ? 'success' : 'warning'}>
          {a.status === 'escalate' ? 'escalated to HoD' : a.status === 'ack' ? 'parent acknowledged' : 'alert sent · 22m ago'}
        </Pill>
        <div style={{ fontSize: 11, color: 'var(--fg-3)', marginTop: 6 }}>{a.status === 'alert' ? 'sms + push + email' : a.status === 'ack' ? 'reason logged' : 'counselor notified'}</div>
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
        {a.status === 'alert' && <>
          <button className="btn btn-secondary btn-sm" onClick={onAck}>log reply</button>
          <button className="btn btn-ghost btn-sm" onClick={onEscalate} title="escalate to HoD" style={{ padding: 8 }}>
            <Icon name="flag" size={14}/>
          </button>
        </>}
        {a.status === 'ack' && <button className="btn btn-ghost btn-sm">view thread →</button>}
        {a.status === 'escalate' && <button className="btn btn-primary btn-sm">open case</button>}
      </div>
    </div>
  );
};

const EscalationLadder = () => (
  <div className="card-elev card">
    <SectionHeader title="escalation rules"
      action={<button className="btn btn-ghost btn-sm">edit rules</button>}/>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
      {[
        { t: '+30 min', h: 'no parent response', a: 'auto-resend sms + call attempt', tone: 'warning' },
        { t: '+2 hours', h: 'still no response', a: 'escalate to HoD · counselor flagged', tone: 'danger' },
        { t: '3rd day', h: 'pattern detected', a: 'mark as chronic · trigger remedial plan', tone: 'info' },
      ].map((r, i) => (
        <div key={i} style={{ padding: 16, borderRadius: 3, background: 'var(--paper-50)', border: '1px solid var(--ink-100)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 6, height: 6, borderRadius: 999, background: `var(--${r.tone})` }}/>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-3)', fontWeight: 600 }}>{r.t}</span>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--ink-900)', marginTop: 8 }}>{r.h}</div>
          <div style={{ fontSize: 12, color: 'var(--fg-3)', marginTop: 4, lineHeight: 1.5 }}>{r.a}</div>
        </div>
      ))}
    </div>
  </div>
);

Object.assign(window, { ScreenAlerts });
