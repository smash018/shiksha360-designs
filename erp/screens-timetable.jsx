// =================================================================
// TIMETABLE MODULE — E19 Setup wizard · E20 Constraints · E21 Generator · E22 Approval · E23 Disruption
// =================================================================

// -----------------------------------------------------------------
// E19 — Master Data Setup Wizard
// -----------------------------------------------------------------
const ScreenE19Setup = () => {
  const steps = [
    { l: 'Classes & sections', sub: 'grade, division, strength' },
    { l: 'Subjects & periods', sub: 'per week, per class' },
    { l: 'Teacher mapping',    sub: 'subjects, max load' },
    { l: 'Rooms & labs',       sub: 'name, capacity, type' },
    { l: 'Day structure',      sub: 'slots, breaks' },
    { l: 'Week template',      sub: 'mon–sat, half-days' },
  ];
  const [active, setActive] = React.useState(2);

  return (
    <>
      <StepHeader steps={steps} active={active}/>

      {active === 2 && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
          <Card title="Teacher mapping" subtitle="link teachers to subjects & set workload caps">
            <table className="tbl">
              <thead><tr><th>Teacher</th><th>Subjects</th><th style={{ textAlign: 'right' }}>Max / day</th><th style={{ textAlign: 'right' }}>Max / week</th><th style={{ textAlign: 'right' }}>Current load</th></tr></thead>
              <tbody>
                {[
                  { n: 'Ms. Iyer',         s: 'Physics IX, X, XI-Sci',       d: 5, w: 24, c: 22 },
                  { n: 'Mr. Rao',          s: 'Mathematics IX, X',           d: 5, w: 24, c: 24, full: true },
                  { n: 'Mrs. D\u2019Souza',s: 'English IX, X, XI all',       d: 5, w: 22, c: 20 },
                  { n: 'Mr. Kapoor',       s: 'Chemistry IX, X, XI-Sci',     d: 5, w: 22, c: 18 },
                  { n: 'Ms. Banerjee',     s: 'Hindi VI, VII, VIII, IX',      d: 5, w: 24, c: 21 },
                  { n: 'Mr. Verma',        s: 'Social Studies VI–X',          d: 5, w: 22, c: 20 },
                  { n: 'Ms. Pillai',       s: 'Biology IX, X, XI-Sci',       d: 5, w: 22, c: 19 },
                  { n: 'Mr. Khanna',       s: 'P.E. all grades',              d: 4, w: 16, c: 16, full: true },
                ].map((t, i) => (
                  <tr key={i}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Avatar initials={t.n.split(' ').map(w => w[0].replace(/[^A-Z]/i,'')).filter(Boolean).slice(0,2).join('')} size={24}/>
                        <span style={{ fontWeight: 600 }}>{t.n}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--n600)' }}>{t.s}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{t.d}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{t.w}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <div className="bar-track" style={{ width: 60, height: 4 }}>
                          <div className="bar-fill" style={{ width: `${(t.c / t.w) * 100}%`, background: t.full ? 'var(--w-ic)' : 'var(--brand)' }}/>
                        </div>
                        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, color: t.full ? 'var(--w-tx)' : 'var(--n700)' }}>{t.c}/{t.w}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card title="Validation" subtitle="must pass before generator">
            {[
              { t: 'All subjects mapped',          ok: true,  s: '38 of 38 subjects assigned' },
              { t: 'No teacher over-allocated',    ok: false, s: 'Mr. Rao & Mr. Khanna at cap' },
              { t: 'Coverage for all sections',    ok: true,  s: '15 sections covered' },
              { t: 'Backup teachers for labs',     ok: true,  s: '2nd teacher set for Phy/Chem/Bio' },
              { t: 'Substitute pool available',    ok: false, s: '4 teachers as substitutes (need 6+)' },
            ].map((v, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0', borderBottom: i < 4 ? '1px dashed var(--n100)' : 'none' }}>
                <Icon name={v.ok ? 'circle-check' : 'alert-triangle'} size={14} stroke={2} style={{ color: v.ok ? 'var(--s-ic)' : 'var(--w-ic)', flexShrink: 0, marginTop: 2 }}/>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--n900)' }}>{v.t}</div>
                  <div style={{ fontSize: 10, color: 'var(--n500)' }}>{v.s}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Btn kind="secondary" icon="chevron-left" onClick={() => setActive(Math.max(0, active - 1))}>back</Btn>
        <span style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>Step {active + 1} of {steps.length}</span>
        <Btn kind="primary" onClick={() => setActive(Math.min(steps.length - 1, active + 1))}>continue · {steps[Math.min(active + 1, steps.length - 1)].l} <Icon name="arrow-right" size={11}/></Btn>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E20 — Constraint Configuration
// -----------------------------------------------------------------
const ScreenE20Constraints = () => {
  const [tab, setTab] = React.useState('soft');
  const hard = [
    { t: 'No teacher clash',          d: 'a teacher may teach only 1 class per period',   on: true, locked: true },
    { t: 'No room double-booking',    d: 'only 1 class per room per period',              on: true, locked: true },
    { t: 'No class double-booking',   d: 'only 1 subject per class per period',            on: true, locked: true },
    { t: 'Respect day structure',     d: 'no class during break / assembly / lunch',       on: true, locked: true },
  ];
  const soft = [
    { t: 'No back-to-back same subject', d: 'discourage two periods of the same subject in a row', on: true,  weight: 70 },
    { t: 'Honor AM / PM preference',     d: 'put preferred teachers in their preferred halves',     on: true,  weight: 55 },
    { t: 'Balance teacher load by day',  d: 'spread periods evenly across the week',                on: true,  weight: 80 },
    { t: 'Avoid lab + lab in same day',  d: 'unless explicitly scheduled (e.g. exam day)',         on: true,  weight: 40 },
    { t: 'P.E. before lunch',            d: 'physical activity preferred in morning slots',         on: false, weight: 30 },
    { t: 'Mathematics in morning',       d: 'high-cognition subjects early in the day',             on: true,  weight: 60 },
  ];
  const special = [
    { t: 'Lab L-3 · Physics only',          d: 'reserved for Physics IX, X, XI-Sci' },
    { t: 'Shared resource · Library',       d: 'max 1 class at a time · 90-min slots' },
    { t: 'Assembly · whole school',         d: '7:45 every Monday' },
    { t: 'PT block · Wed afternoon',        d: 'reserved for P.E. across grades' },
  ];

  return (
    <>
      <FilterBar
        filters={['Term 1 · 2026', 'All grades']}
        stats={`4 hard · 6 soft · 4 special constraints`}
        right={<Btn kind="primary" icon="check">save & generate</Btn>}
      />

      <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2 }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--n200)', padding: '0 14px' }}>
          {[
            { k: 'hard',    l: `Hard (${hard.length})`,       icon: 'lock' },
            { k: 'soft',    l: `Soft (${soft.length})`,       icon: 'sliders' },
            { k: 'special', l: `Special (${special.length})`, icon: 'sparkle' },
          ].map(t => {
            const on = t.k === tab;
            return (
              <div key={t.k} onClick={() => setTab(t.k)} style={{
                padding: '12px 16px', cursor: 'pointer',
                fontSize: 12, fontWeight: on ? 600 : 500,
                color: on ? 'var(--brand-tx)' : 'var(--n500)',
                borderBottom: on ? '2px solid var(--brand)' : '2px solid transparent', marginBottom: -1,
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <Icon name={t.icon} size={12}/> {t.l}
              </div>
            );
          })}
        </div>

        <div style={{ padding: 14 }}>
          {tab === 'hard' && hard.map((c, i) => (
            <ConstraintCard key={i} c={c} kind="hard"/>
          ))}
          {tab === 'soft' && soft.map((c, i) => (
            <ConstraintCard key={i} c={c} kind="soft"/>
          ))}
          {tab === 'special' && special.map((c, i) => (
            <ConstraintCard key={i} c={c} kind="special"/>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Card title="Teacher preferences" subtitle="free-period requests · AM/PM preference">
          {[
            { n: 'Ms. Iyer',          p: 'Free Wed afternoon · prefers AM' },
            { n: 'Mrs. D\u2019Souza', p: 'Free Fri afternoon' },
            { n: 'Mr. Rao',           p: 'No preference' },
            { n: 'Mr. Kapoor',        p: 'Prefers PM · double labs on Tue' },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: i < 3 ? '1px dashed var(--n100)' : 'none', fontSize: 12 }}>
              <span style={{ fontWeight: 600 }}>{t.n}</span>
              <span style={{ color: 'var(--n500)' }}>{t.p}</span>
            </div>
          ))}
        </Card>
        <Card title="Workload balance · global" subtitle="apply to all teachers unless overridden">
          {[
            { l: 'Max periods per day',  v: 5, min: 1, max: 8 },
            { l: 'Max periods per week', v: 24, min: 1, max: 40 },
            { l: 'Min free periods/week',v: 4, min: 0, max: 10 },
          ].map((s, i) => (
            <div key={i} style={{ padding: '8px 0', borderBottom: i < 2 ? '1px dashed var(--n100)' : 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 500 }}>{s.l}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, fontWeight: 600 }}>{s.v}</span>
              </div>
              <div style={{ position: 'relative', height: 4, background: 'var(--n100)', borderRadius: 2 }}>
                <div style={{ height: '100%', width: `${((s.v - s.min) / (s.max - s.min)) * 100}%`, background: 'var(--brand)', borderRadius: 2 }}/>
                <div style={{ position: 'absolute', top: -3, left: `${((s.v - s.min) / (s.max - s.min)) * 100}%`, width: 10, height: 10, borderRadius: 999, background: 'var(--brand)', border: '2px solid var(--n0)', transform: 'translateX(-5px)' }}/>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
};

const ConstraintCard = ({ c, kind }) => {
  const [on, setOn] = React.useState(c.on ?? true);
  const [weight, setWeight] = React.useState(c.weight ?? 50);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--n50)', border: '1px solid var(--n200)', borderRadius: 2, marginBottom: 6, opacity: c.locked && !on ? 0.5 : 1 }}>
      <div onClick={() => !c.locked && setOn(!on)} style={{
        width: 32, height: 18, borderRadius: 999,
        background: on ? 'var(--brand)' : 'var(--n300)',
        cursor: c.locked ? 'not-allowed' : 'pointer', position: 'relative', flexShrink: 0,
      }}>
        <span style={{ position: 'absolute', top: 2, left: on ? 16 : 2, width: 14, height: 14, borderRadius: 999, background: 'var(--n0)', transition: 'left 0.15s ease' }}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--n900)' }}>{c.t}</span>
          {c.locked && <Icon name="lock" size={10} stroke={2} style={{ color: 'var(--n400)' }}/>}
        </div>
        <div style={{ fontSize: 11, color: 'var(--n500)', marginTop: 2 }}>{c.d}</div>
      </div>
      {kind === 'soft' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 200 }}>
          <span style={{ fontSize: 10, color: 'var(--n500)', fontWeight: 600 }}>weight</span>
          <input type="range" min={0} max={100} value={weight} onChange={e => setWeight(parseInt(e.target.value, 10))} style={{ flex: 1 }}/>
          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, width: 28, textAlign: 'right' }}>{weight}</span>
        </div>
      )}
    </div>
  );
};

// -----------------------------------------------------------------
// E21 — Timetable Generator
// -----------------------------------------------------------------
const ScreenE21Generator = () => {
  const days = ['MON','TUE','WED','THU','FRI','SAT'];
  const periods = 6;
  // Generate a deterministic timetable with a couple of conflicts highlighted
  const slot = (di, pi) => {
    const subjects = ['Physics','Math','English','Hindi','Chemistry','Biology','Social','P.E.','Sanskrit','Comp.'];
    const rooms = ['204','207','L-3','L-1','L-2','208','Field','Hall'];
    const teachers = ['Iyer','Rao','D\u2019Souza','Banerjee','Kapoor','Pillai','Verma','Khanna'];
    const i = (di * 7 + pi * 11) % subjects.length;
    return { s: subjects[i], r: rooms[i % rooms.length], t: teachers[i % teachers.length] };
  };
  const conflicts = { '1-2': 'teacher clash', '4-4': 'room conflict' };
  const versions = ['v3 · current', 'v2 · 12 May', 'v1 · 08 May'];

  return (
    <>
      <FilterBar
        filters={['Class IX-B · view', 'v3 · current', '6 periods × 6 days']}
        stats="2 conflicts · 1 soft-violation · ranked 1st of 4 generated options"
        right={<>
          <Btn kind="secondary" icon="refresh">re-generate</Btn>
          <Btn kind="secondary">compare versions</Btn>
          <Btn kind="primary" icon="send">send to HoD review</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: 12 }}>
        <Card title="Generated grid · IX-B" subtitle="drag a cell to move · conflicts highlighted in red" pad={0}>
          <div style={{ display: 'grid', gridTemplateColumns: `60px repeat(${days.length}, 1fr)`, gap: 1, background: 'var(--n200)' }}>
            <div style={{ background: 'var(--n50)', padding: '10px 8px' }}></div>
            {days.map(d => (
              <div key={d} style={{ background: 'var(--n50)', padding: '10px 8px', textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--n700)', fontFamily: 'var(--f-mono)' }}>{d}</div>
            ))}
            {Array.from({ length: periods }).map((_, pi) => (
              <React.Fragment key={pi}>
                <div style={{ background: 'var(--n50)', padding: '14px 6px', textAlign: 'right', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>P{pi + 1}</div>
                {days.map((d, di) => {
                  const conflict = conflicts[`${di}-${pi}`];
                  const s = slot(di, pi);
                  return (
                    <div key={di} style={{
                      background: conflict ? 'var(--d-bg)' : 'var(--n0)',
                      border: conflict ? '1px solid var(--d-ic)' : 'none',
                      padding: '8px', cursor: 'grab', minHeight: 56,
                      position: 'relative',
                    }} title={conflict || ''}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: conflict ? 'var(--d-tx)' : 'var(--n900)' }}>{s.s}</div>
                      <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 2 }}>{s.t} · {s.r}</div>
                      {conflict && <div style={{ position: 'absolute', top: 4, right: 4 }}><Icon name="alert-triangle" size={10} stroke={2.4} style={{ color: 'var(--d-ic)' }}/></div>}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card title="Conflicts" subtitle="must resolve before publish">
            <div className="alert alert-d" style={{ padding: '10px 12px', marginBottom: 8, alignItems: 'flex-start' }}>
              <Icon name="alert-triangle" size={14} stroke={2} style={{ color: 'var(--d-ic)', marginTop: 1, flexShrink: 0 }}/>
              <div style={{ fontSize: 12, flex: 1 }}>
                <strong>Teacher clash · Tue P3</strong><br/>
                <span style={{ opacity: 0.85 }}>Ms. Iyer double-booked IX-B + X-A</span>
                <div style={{ marginTop: 6 }}><Btn kind="danger" style={{ padding: '3px 8px', fontSize: 11 }}>auto-resolve</Btn></div>
              </div>
            </div>
            <div className="alert alert-d" style={{ padding: '10px 12px', alignItems: 'flex-start' }}>
              <Icon name="alert-triangle" size={14} stroke={2} style={{ color: 'var(--d-ic)', marginTop: 1, flexShrink: 0 }}/>
              <div style={{ fontSize: 12, flex: 1 }}>
                <strong>Room conflict · Fri P5</strong><br/>
                <span style={{ opacity: 0.85 }}>Lab L-3 booked by IX-B & X-A</span>
                <div style={{ marginTop: 6 }}><Btn kind="danger" style={{ padding: '3px 8px', fontSize: 11 }}>auto-resolve</Btn></div>
              </div>
            </div>
          </Card>

          <Card title="Version history">
            {versions.map((v, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: i < versions.length - 1 ? '1px dashed var(--n100)' : 'none', fontSize: 12 }}>
                <span style={{ fontWeight: i === 0 ? 600 : 500 }}>{v}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)' }}>{i === 0 ? 'today' : `−${i}`}</span>
              </div>
            ))}
            <Btn kind="ghost" style={{ marginTop: 8 }} icon="eye" full>diff vs previous</Btn>
          </Card>
        </div>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E22 — Approval Workflow
// -----------------------------------------------------------------
const ScreenE22Approval = () => (
  <>
    <StepHeader
      steps={[
        { l: 'Generated',   sub: 'v3 · 28 May' },
        { l: 'HoD review',  sub: 'in progress' },
        { l: 'Principal',   sub: 'awaiting HoDs' },
        { l: 'Published',   sub: '— not yet —' },
      ]}
      active={1}/>

    <Card title="Department-wise approval" subtitle="each HoD must approve before Principal sees it">
      <table className="tbl">
        <thead><tr><th>Department</th><th>HoD</th><th>Sections affected</th><th style={{ textAlign: 'right' }}>Conflicts</th><th>Soft violations</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
        <tbody>
          {[
            { d: 'Sciences',     h: 'Ms. Iyer',          sec: 9, c: 0, sv: 'No backbacks · OK', s: 'approved' },
            { d: 'Mathematics',  h: 'Mr. Rao',           sec: 11,c: 0, sv: 'Math AM · 1 v.',   s: 'approved' },
            { d: 'Languages',    h: 'Mrs. D\u2019Souza', sec: 13,c: 1, sv: 'P.E. afternoon',   s: 'changes' },
            { d: 'Social',       h: 'Mr. Verma',         sec: 8, c: 0, sv: 'no major',          s: 'pending' },
            { d: 'Physical Ed.', h: 'Mr. Khanna',        sec: 15,c: 0, sv: 'no major',          s: 'approved' },
            { d: 'Computer Sci.',h: 'Ms. Singh',         sec: 4, c: 0, sv: 'no major',          s: 'pending' },
          ].map((r, i) => (
            <tr key={i}>
              <td style={{ fontWeight: 600 }}>{r.d}</td>
              <td style={{ color: 'var(--n600)' }}>{r.h}</td>
              <td style={{ fontFamily: 'var(--f-mono)' }}>{r.sec}</td>
              <td style={{ textAlign: 'right' }}>{r.c > 0 ? <Status kind="absent" label={String(r.c)}/> : <span style={{ fontFamily: 'var(--f-mono)', color: 'var(--s-tx)', fontWeight: 600 }}>0</span>}</td>
              <td style={{ color: 'var(--n500)', fontSize: 11 }}>{r.sv}</td>
              <td>
                {r.s === 'approved' && <Status kind="approved" label="approved"/>}
                {r.s === 'pending'  && <Status kind="pending"  label="awaiting"/>}
                {r.s === 'changes'  && <Status kind="rejected" label="requested changes"/>}
              </td>
              <td style={{ textAlign: 'right' }}>
                {r.s === 'changes' && <Btn kind="secondary" style={{ padding: '3px 8px', fontSize: 11 }}>view comments</Btn>}
                {r.s === 'pending' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>nudge HoD</Btn>}
                {r.s === 'approved' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>view</Btn>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>

    <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
      <Card title="HoD comment thread · Languages" subtitle="Mrs. D'Souza requested changes">
        {[
          { who: 'Mrs. D\u2019Souza', t: 'IX-B has English back-to-back on Wed (P3 + P4). Please separate.', w: '2h ago' },
          { who: 'System', t: 'Auto-suggestion: swap IX-B Wed P3 with Thu P5 (Hindi). No new conflicts created.', w: '1h ago' },
          { who: 'Ms. Iyer', t: 'Looks good. Apply and re-publish.', w: '30m ago' },
        ].map((n, i) => (
          <div key={i} style={{ padding: '10px 12px', background: n.who === 'System' ? 'var(--brand-lt)' : 'var(--n50)', borderRadius: 2, marginBottom: 8, border: n.who === 'System' ? '0.5px solid var(--brand)' : 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>
              <span style={{ fontWeight: 700, color: n.who === 'System' ? 'var(--brand-tx)' : 'var(--n700)' }}>{n.who}</span>
              <span>{n.w}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--n800)', marginTop: 6, lineHeight: 1.5 }}>{n.t}</div>
          </div>
        ))}
      </Card>

      <Card title="Publish action" subtitle="Principal only · pushes to all apps">
        <div className="alert alert-l" style={{ padding: '12px 14px', alignItems: 'flex-start', marginBottom: 12 }}>
          <Icon name="lock" size={14} stroke={2} style={{ color: 'var(--l-ic)', flexShrink: 0, marginTop: 1 }}/>
          <div style={{ fontSize: 12, lineHeight: 1.5 }}>
            <strong>Once locked & published</strong>, the timetable is pushed to Teacher Apps and Parent Apps. Any further change requires a disruption-handling ticket and auto-notifies affected users.
          </div>
        </div>
        <Btn kind="primary" icon="lock" full>lock & publish v3</Btn>
        <div style={{ marginTop: 8 }}><Btn kind="ghost" full>schedule for Mon 02 Jun</Btn></div>
      </Card>
    </div>
  </>
);

// -----------------------------------------------------------------
// E23 — Disruption Handling
// -----------------------------------------------------------------
const ScreenE23Disruption = () => (
  <>
    <FilterBar
      filters={['This week', 'All types']}
      stats="3 changes today · 11 this week · all stakeholders notified"
      right={<Btn kind="primary" icon="plus">log a change</Btn>}
    />

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      <Card title="New change · form" subtitle="auto-detects impact and notifies all affected users">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 4 }}>CHANGE TYPE</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
              {['Extra class','Event','Exam swap','PT/Lab swap'].map((t, i) => (
                <button key={t} style={{
                  padding: '8px 10px', borderRadius: 2,
                  background: i === 1 ? 'var(--brand)' : 'var(--n0)',
                  color: i === 1 ? 'var(--n0)' : 'var(--n900)',
                  border: `1px solid ${i === 1 ? 'var(--brand-dk)' : 'var(--n300)'}`,
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>{t}</button>
              ))}
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ marginBottom: 4 }}>AFFECTED CLASSES</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {['IX-A','IX-B','IX-C'].map(c => (
                <Chip key={c} kind="brand">{c} <Icon name="x" size={10}/></Chip>
              ))}
              <Btn kind="ghost" icon="plus" style={{ padding: '3px 8px', fontSize: 11 }}>add class</Btn>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>DATE</div>
              <input className="input" defaultValue="Fri, 30 May 2026"/>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>PERIODS</div>
              <input className="input" defaultValue="P4 → P6 (study hall)"/>
            </div>
          </div>

          <div>
            <div className="eyebrow" style={{ marginBottom: 4 }}>REASON / NOTE</div>
            <textarea className="input" rows={3} defaultValue="Career counselling guest speaker — class 9 cohort, auditorium."/>
          </div>

          <Btn kind="primary" full icon="send">preview impact & notify</Btn>
        </div>
      </Card>

      <Card title="Impact preview" subtitle="auto-generated from your selection">
        <div style={{ background: 'var(--w-bg)', border: '1px solid var(--w-bd)', borderRadius: 2, padding: 12, marginBottom: 12 }}>
          <div className="eyebrow" style={{ color: 'var(--w-tx)' }}>NOTIFICATIONS THAT WILL FIRE</div>
          <div style={{ fontSize: 12, color: 'var(--w-tx)', marginTop: 6, lineHeight: 1.6 }}>
            <strong>99 parents</strong> (IX-A, IX-B, IX-C)<br/>
            <strong>12 teachers</strong> with periods displaced<br/>
            <strong>3 rooms</strong> reassigned (204, 207, Auditorium)
          </div>
        </div>

        <div className="eyebrow" style={{ marginBottom: 6 }}>AFFECTED PERIODS</div>
        <table className="tbl">
          <thead><tr><th>Class</th><th>P4 was</th><th>P5 was</th><th>P6 was</th></tr></thead>
          <tbody>
            <tr><td>IX-A</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>English</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Math</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Bio</td></tr>
            <tr><td>IX-B</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Hindi</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Physics</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Social</td></tr>
            <tr><td>IX-C</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Chem</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Hindi</td><td style={{ textDecoration: 'line-through', color: 'var(--n400)' }}>Math</td></tr>
          </tbody>
        </table>
        <div style={{ marginTop: 10, padding: 10, background: 'var(--brand-lt)', border: '1px solid var(--brand)', borderRadius: 2, fontSize: 11, color: 'var(--brand-tx)' }}>
          <strong>Will be:</strong> Career counselling · Auditorium · 11:30–14:00. Re-scheduling suggestions queued for Mon.
        </div>
      </Card>
    </div>

    <Card title="Change log · audit trail" subtitle="every disruption logged with version + diff" style={{ marginTop: 12 }}>
      <table className="tbl">
        <thead><tr><th>When</th><th>Type</th><th>Classes</th><th>By</th><th>Notifications</th><th>Note</th></tr></thead>
        <tbody>
          {[
            { w: '28 May · 8:32', t: 'Sub assignment',   c: 'XI-Sci',         by: 'Ms. Iyer', n: '34 sent · 32 read', note: 'Mrs. D\u2019Souza absent · auto-suggested' },
            { w: '27 May · 14:10',t: 'Extra class',      c: 'X-A, X-B',       by: 'Mr. Rao',  n: '82 sent', note: 'Math revision before unit test' },
            { w: '26 May · 10:05',t: 'Event',            c: 'whole school',   by: 'Principal',n: '681 sent', note: 'Annual day rehearsal · P5 onwards' },
            { w: '23 May · 16:48',t: 'Exam swap',        c: 'IX-A, IX-B, IX-C',by:'Ms. Iyer',  n: '99 sent', note: 'Maths unit test moved from Mon → Wed' },
            { w: '22 May · 9:01', t: 'Room change',      c: 'X-A',            by: 'Mr. Verma',n: '40 sent', note: 'Lab L-1 → Lab L-2 due to maintenance' },
          ].map((r, i) => (
            <tr key={i}>
              <td style={{ fontFamily: 'var(--f-mono)', color: 'var(--n500)' }}>{r.w}</td>
              <td><Chip kind="n">{r.t}</Chip></td>
              <td style={{ fontFamily: 'var(--f-mono)' }}>{r.c}</td>
              <td>{r.by}</td>
              <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{r.n}</td>
              <td style={{ color: 'var(--n600)' }}>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </>
);

Object.assign(window, { ScreenE19Setup, ScreenE20Constraints, ScreenE21Generator, ScreenE22Approval, ScreenE23Disruption });
