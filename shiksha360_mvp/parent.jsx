// =================================================================
// PARENT APP — Mobile, 4px radius, calm/trustworthy, consumption surface
// Screens: P1 Home · P5 Attendance Heatmap · P7 Fee Dashboard
// =================================================================

const parentPad = { padding: '0 18px' };
const parentCard = {
  background: 'var(--n0)', border: '1px solid var(--n200)',
  borderRadius: 4, padding: 18,
  boxShadow: '0 1px 0 rgba(26,21,18,0.03)',
};

// ----- Child switcher (persistent top bar) -----
const ChildSwitcher = ({ child = 'Aanya Sharma', cls = 'Class IX-B · #1' }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 10,
    padding: '14px 18px 12px', background: 'var(--n0)',
    borderBottom: '1px solid var(--n100)',
  }}>
    <Avatar initials="AS" size={36} tone="brand"/>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10, color: 'var(--n500)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>VIEWING</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--n900)' }}>{child}</span>
        <Icon name="chevron-down" size={16} style={{ color: 'var(--n500)' }}/>
      </div>
      <div style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{cls}</div>
    </div>
    <button style={{ border: 0, background: 'var(--n100)', borderRadius: 999, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      <Icon name="bell" size={18} stroke={1.6} style={{ color: 'var(--n700)' }}/>
      <span style={{ position: 'absolute', top: 7, right: 9, width: 7, height: 7, borderRadius: 999, background: 'var(--d-ic)', border: '1.5px solid var(--n100)' }}/>
    </button>
  </div>
);

// ----- Bottom tab bar -----
const ParentTabs = ({ active = 'home' }) => {
  const tabs = [
    { k: 'home', i: 'home', l: 'Home' },
    { k: 'academics', i: 'graduation', l: 'Academics' },
    { k: 'attendance', i: 'calendar', l: 'Attendance' },
    { k: 'fees', i: 'wallet', l: 'Fees' },
    { k: 'more', i: 'menu', l: 'More' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      display: 'grid', gridTemplateColumns: 'repeat(5,1fr)',
      background: 'var(--n0)', borderTop: '1px solid var(--n200)',
      paddingTop: 8, paddingBottom: 26,
    }}>
      {tabs.map(t => {
        const on = t.k === active;
        return (
          <div key={t.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '4px 0', position: 'relative' }}>
            {on && <div style={{ position: 'absolute', top: -8, left: '30%', right: '30%', height: 2, background: 'var(--brand)' }}/>}
            <Icon name={t.i} size={20} stroke={on ? 2 : 1.6} style={{ color: on ? 'var(--brand)' : 'var(--n400)' }}/>
            <span style={{ fontSize: 10, fontWeight: on ? 600 : 500, color: on ? 'var(--n900)' : 'var(--n500)' }}>{t.l}</span>
          </div>
        );
      })}
    </div>
  );
};

// =================================================================
// P1 — Home Dashboard
// =================================================================
const ParentHome = () => {
  const periods = [
    { p: 'P1', t: '7:45', s: 'Assembly', r: '—', done: true },
    { p: 'P2', t: '8:30', s: 'Physics', r: 'Lab L-3', now: true },
    { p: 'P3', t: '9:20', s: 'Mathematics', r: 'Room 204' },
    { p: 'P4', t: '10:10', s: 'English', r: 'Room 207' },
    { p: 'P5', t: '11:30', s: 'Hindi', r: 'Room 211' },
    { p: 'P6', t: '12:20', s: 'P.E.', r: 'Field' },
  ];
  return (
    <div style={{ background: 'var(--n50)', minHeight: '100%', paddingBottom: 100 }} className="surface-parent">
      <ChildSwitcher/>

      {/* Greeting + headline */}
      <div style={{ ...parentPad, paddingTop: 22, paddingBottom: 14 }}>
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 28, fontWeight: 400, color: 'var(--n900)', lineHeight: 1.15, letterSpacing: '-0.015em' }}>
          Good morning,<br/><em style={{ fontStyle: 'italic', color: 'var(--brand-tx)' }}>Mr. Sharma</em>
        </div>
        <div style={{ fontSize: 13, color: 'var(--n500)', marginTop: 6, fontFamily: 'var(--f-mono)' }}>WED · 28 MAY 2026</div>
      </div>

      {/* Attendance snapshot — featured plunk card */}
      <div style={parentPad}>
        <div className="plunk-card" style={{ background: 'var(--n900)', borderColor: 'var(--n900)', color: 'var(--n0)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 10, color: 'rgba(253,252,248,0.55)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>TODAY'S STATUS</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <Icon name="circle-check" size={22} stroke={2} style={{ color: '#8FCD89' }}/>
                <span style={{ fontFamily: 'var(--f-display)', fontSize: 26, fontWeight: 400 }}>Marked Present</span>
              </div>
              <div style={{ fontSize: 12, color: 'rgba(253,252,248,0.6)', marginTop: 4, fontFamily: 'var(--f-mono)' }}>Period 1 · 7:48am</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--f-mono)', fontSize: 22, fontWeight: 500 }}>94<span style={{ fontSize: 13, opacity: 0.55 }}>%</span></div>
              <div style={{ fontSize: 10, opacity: 0.55, textTransform: 'uppercase', letterSpacing: '0.08em' }}>THIS TERM</div>
            </div>
          </div>
        </div>
      </div>
      <style>{`.plunk-card::before { background: var(--n800); } .plunk-card::after { background: var(--n800); }`}</style>

      {/* Today section header */}
      <div style={{ ...parentPad, marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div className="h-disp" style={{ fontSize: 22 }}>Today at school</div>
        <span style={{ fontSize: 12, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>6 periods</span>
      </div>

      {/* Timetable */}
      <div style={{ ...parentPad, marginTop: 12 }}>
        <div style={{ ...parentCard, padding: 0 }}>
          {periods.map((p, i) => (
            <div key={p.p} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 18px',
              borderBottom: i < periods.length - 1 ? '1px solid var(--n100)' : 'none',
              background: p.now ? 'var(--w-bg)' : 'transparent',
              opacity: p.done && !p.now ? 0.5 : 1,
            }}>
              <div style={{ width: 44, textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)', fontWeight: 600 }}>{p.t}</div>
                <div style={{ fontSize: 9, color: 'var(--n400)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginTop: 2 }}>{p.p}</div>
              </div>
              <div style={{ width: 1, height: 32, background: p.now ? 'var(--w-ic)' : 'var(--n200)' }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--n900)' }}>{p.s}</div>
                <div style={{ fontSize: 12, color: 'var(--n500)' }}>{p.r}</div>
              </div>
              {p.now && <Status kind="upcoming" label="now"/>}
              {p.done && !p.now && <Icon name="check" size={14} style={{ color: 'var(--s-ic)' }} stroke={2.4}/>}
            </div>
          ))}
        </div>
      </div>

      {/* Pending actions */}
      <div style={{ ...parentPad, marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div className="h-disp" style={{ fontSize: 22 }}>Needs your attention</div>
        <span className="badge badge-d">2</span>
      </div>

      <div style={{ ...parentPad, marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Fee overdue card */}
        <div className="alert alert-d" style={{ alignItems: 'center', padding: '14px 16px' }}>
          <Icon name="alert-triangle" size={20} stroke={2} style={{ color: 'var(--d-ic)', flexShrink: 0 }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--d-tx)' }}>Term-2 fees overdue</div>
            <div style={{ fontSize: 12, color: 'var(--d-tx)', opacity: 0.75, marginTop: 2 }}>₹ 18,420 · due 25 May</div>
          </div>
          <Plunk variant="" sm icon="rupee">Pay</Plunk>
        </div>

        {/* PTM slot */}
        <div style={{ ...parentCard, display: 'flex', gap: 12, alignItems: 'center', padding: '14px 16px' }}>
          <div style={{ width: 40, height: 40, borderRadius: 4, background: 'var(--i-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="calendar" size={20} stroke={1.8} style={{ color: 'var(--i-ic)' }}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--n900)' }}>PTM slot available</div>
            <div style={{ fontSize: 12, color: 'var(--n500)' }}>Sat 31 May · book by Thu</div>
          </div>
          <Icon name="chevron-right" size={18} style={{ color: 'var(--n400)' }}/>
        </div>

        {/* Today's daily digest */}
        <div style={{ ...parentCard, padding: '16px 18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="eyebrow">TAUGHT TODAY · IX-B</span>
            <span style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>5h ago</span>
          </div>
          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { s: 'Physics', t: 'Ch.4 · Refraction of light · examples' },
              { s: 'Mathematics', t: 'Ch.6 · Quadratic equations · practice' },
              { s: 'English', t: 'Ch.3 · The Letter (Dhumaketu) · discussion' },
            ].map(d => (
              <div key={d.s} style={{ display: 'flex', gap: 10 }}>
                <span style={{ width: 4, alignSelf: 'stretch', background: 'var(--brand)', borderRadius: 2 }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, color: 'var(--n500)', fontWeight: 600 }}>{d.s}</div>
                  <div style={{ fontSize: 14, color: 'var(--n800)', marginTop: 1 }}>{d.t}</div>
                </div>
              </div>
            ))}
          </div>
          <button style={{ marginTop: 14, width: '100%', background: 'transparent', border: '1px solid var(--n200)', padding: '10px', borderRadius: 4, color: 'var(--n700)', fontFamily: 'var(--f-body)', fontWeight: 600, fontSize: 13, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
            view full syllabus progress <Icon name="arrow-right" size={13}/>
          </button>
        </div>
      </div>

      <ParentTabs active="home"/>
    </div>
  );
};

// =================================================================
// P5 — Attendance Heatmap
// =================================================================
const ParentAttendance = () => {
  // 35 cells (5 weeks × 7 days), May 2026
  // 0=present 1=absent 2=late 3=leave 4=holiday 5=weekend 6=future 7=padding(prev month)
  const grid = [
    7,7,7,7,0,5,5,
    0,0,2,0,0,5,5,
    0,1,0,0,0,5,5,
    0,0,4,0,3,5,5,
    0,0,0,6,6,5,5,
    6,6,6,6,6,5,5,
  ];
  const dayNum = (idx) => idx - 4 + 1; // first cell is 28 Apr; cell 4 = May 1
  const cellColor = (v) => ({
    0: 'var(--s-ic)',
    1: 'var(--d-ic)',
    2: 'var(--w-ic)',
    3: 'var(--l-ic)',
    4: 'var(--n300)',
    5: 'var(--n100)',
    6: 'var(--n100)',
    7: 'transparent',
  }[v]);

  return (
    <div style={{ background: 'var(--n50)', minHeight: '100%', paddingBottom: 100 }} className="surface-parent">
      <ChildSwitcher/>

      <div style={{ ...parentPad, paddingTop: 18, paddingBottom: 14 }}>
        <div className="eyebrow">ATTENDANCE</div>
        <div className="h-disp" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 4 }}>
          <em style={{ fontStyle: 'italic' }}>May</em> at a glance
        </div>
      </div>

      {/* Stats */}
      <div style={{ ...parentPad, marginBottom: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          <StatBox big="94" unit="%" label="present" tone="s"/>
          <StatBox big="3"  unit="d"  label="absent"  tone="d"/>
          <StatBox big="1"  unit="d"  label="late"    tone="w"/>
        </div>
      </div>

      {/* Threshold warning */}
      <div style={{ ...parentPad, marginBottom: 18 }}>
        <div className="alert alert-s" style={{ padding: '12px 14px' }}>
          <Icon name="check-check" size={18} stroke={2} style={{ color: 'var(--s-ic)', flexShrink: 0 }}/>
          <div style={{ fontSize: 13, lineHeight: 1.4 }}>
            Comfortably above the <strong>75% threshold</strong>. Last absence was Tue 13 May.
          </div>
        </div>
      </div>

      {/* Month heatmap */}
      <div style={{ ...parentPad }}>
        <div style={{ ...parentCard, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <button style={{ border: 0, background: 'var(--n100)', width: 28, height: 28, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="chevron-left" size={14} stroke={2}/></button>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 18 }}>May 2026</div>
            <button style={{ border: 0, background: 'var(--n100)', width: 28, height: 28, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="chevron-right" size={14} stroke={2}/></button>
          </div>

          {/* Day labels */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6, marginBottom: 6 }}>
            {['M','T','W','T','F','S','S'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center', fontSize: 10, color: 'var(--n400)', fontWeight: 600, letterSpacing: '0.08em', fontFamily: 'var(--f-mono)' }}>{d}</div>
            ))}
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6 }}>
            {grid.map((v, i) => {
              const isToday = i === 23; // Wed 28 May
              return (
                <div key={i} style={{
                  aspectRatio: '1', borderRadius: 4,
                  background: cellColor(v),
                  border: isToday ? '2px solid var(--n900)' : 'none',
                  position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: v === 7 ? 0 : 1,
                }}>
                  {v !== 7 && v !== 5 && (
                    <span style={{ fontSize: 11, fontWeight: 600, color: v === 6 ? 'var(--n400)' : (v === 0 || v === 1 || v === 2 || v === 3) ? 'var(--n0)' : 'var(--n600)', fontFamily: 'var(--f-mono)' }}>
                      {dayNum(i)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--n100)', display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 11, color: 'var(--n500)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--s-ic)' }}/>present</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--d-ic)' }}/>absent</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--w-ic)' }}/>late</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--l-ic)' }}/>on leave</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--n300)' }}/>holiday</span>
          </div>
        </div>
      </div>

      {/* Drill-down for tapped date — Tue 13 May (absent) */}
      <div style={{ ...parentPad, marginTop: 18 }}>
        <div className="eyebrow" style={{ marginBottom: 8 }}>FOCUS — TUE 13 MAY</div>
        <div style={{ ...parentCard, padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <Status kind="absent" label="Absent · unscheduled"/>
              <div style={{ fontSize: 13, color: 'var(--n600)', marginTop: 10, lineHeight: 1.5 }}>
                You replied <em style={{ fontStyle: 'italic', color: 'var(--n900)' }}>"viral fever, will be back wed"</em> at 8:45am.
              </div>
            </div>
          </div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--n100)' }}>
            <Plunk variant="ghost" full sm icon="paperclip">file a leave letter for this</Plunk>
          </div>
        </div>
      </div>

      <ParentTabs active="attendance"/>
    </div>
  );
};

const StatBox = ({ big, unit, label, tone }) => {
  const tx = `var(--${tone}-tx)`;
  return (
    <div style={{ background: `var(--${tone}-bg)`, border: `0.5px solid var(--${tone}-bd)`, borderRadius: 4, padding: '14px 12px', textAlign: 'center' }}>
      <div style={{ fontFamily: 'var(--f-mono)', fontSize: 28, fontWeight: 500, color: tx, lineHeight: 1, letterSpacing: '-0.01em' }}>{big}<span style={{ fontSize: 13, opacity: 0.6 }}>{unit}</span></div>
      <div style={{ fontSize: 11, color: tx, opacity: 0.85, marginTop: 6, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</div>
    </div>
  );
};

// =================================================================
// P7 — Fee Dashboard
// =================================================================
const ParentFees = () => {
  const txns = [
    { d: '08 Apr 26', a: '24,000', n: 'TERM-1 · TUITION + TRANSPORT', s: 'paid', r: 'RCT-78321' },
    { d: '12 Feb 26', a: '4,800',  n: 'ANNUAL · LAB & ACTIVITIES',    s: 'paid', r: 'RCT-77104' },
    { d: '10 Dec 25', a: '24,000', n: 'TERM-3 · TUITION + TRANSPORT', s: 'paid', r: 'RCT-75880' },
    { d: '08 Aug 25', a: '24,000', n: 'TERM-2 · TUITION + TRANSPORT', s: 'paid', r: 'RCT-71992' },
  ];
  return (
    <div style={{ background: 'var(--n50)', minHeight: '100%', paddingBottom: 100 }} className="surface-parent">
      <ChildSwitcher/>

      <div style={{ ...parentPad, paddingTop: 18, paddingBottom: 12 }}>
        <div className="eyebrow">FEES</div>
        <div className="h-disp" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 4 }}>
          <em style={{ fontStyle: 'italic' }}>Outstanding</em>
        </div>
      </div>

      {/* Outstanding hero — plunk card */}
      <div style={parentPad}>
        <div className="plunk-card" style={{ background: 'var(--d-bg)', borderColor: 'var(--d-bd)', padding: '22px 22px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 10, color: 'var(--d-tx)', opacity: 0.75, textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>BALANCE DUE</div>
              <div style={{ fontFamily: 'var(--f-mono)', fontSize: 36, fontWeight: 500, color: 'var(--d-tx)', letterSpacing: '-0.02em', marginTop: 6, lineHeight: 1 }}>
                ₹ 18,420
              </div>
              <div style={{ display: 'inline-flex', gap: 6, alignItems: 'center', marginTop: 12, padding: '4px 10px', borderRadius: 4, background: 'rgba(196,69,58,0.12)', color: 'var(--d-tx)', fontSize: 11, fontWeight: 600 }}>
                <Icon name="alert-triangle" size={11} stroke={2.4}/> 3 days overdue · ₹ 200 late fee
              </div>
            </div>
          </div>
          <div style={{ marginTop: 18 }}>
            <Plunk full icon="rupee" variant="dark">Pay ₹ 18,420 now</Plunk>
          </div>
        </div>
      </div>
      <style>{`.alert-d .plunk::before, .alert-d .plunk::after { background: var(--n800); }`}</style>

      {/* Breakdown */}
      <div style={{ ...parentPad, marginTop: 24 }}>
        <div className="eyebrow" style={{ marginBottom: 10 }}>TERM-2 · BREAKDOWN</div>
        <div style={{ ...parentCard, padding: 0 }}>
          {[
            { c: 'Tuition fee',          a: '14,000' },
            { c: 'Transport · zone B',   a: '3,200' },
            { c: 'Lab & activities',     a: '800' },
            { c: 'Library',              a: '220' },
            { c: 'Late payment fee',     a: '200', warn: true },
          ].map((r, i, arr) => (
            <div key={r.c} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '14px 18px',
              borderBottom: i < arr.length - 1 ? '1px solid var(--n100)' : 'none',
            }}>
              <span style={{ fontSize: 14, color: r.warn ? 'var(--d-tx)' : 'var(--n700)', fontWeight: r.warn ? 600 : 400 }}>{r.c}</span>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 14, fontWeight: 500, color: r.warn ? 'var(--d-tx)' : 'var(--n900)' }}>₹ {r.a}</span>
            </div>
          ))}
        </div>
      </div>

      {/* History */}
      <div style={{ ...parentPad, marginTop: 22, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div className="h-disp" style={{ fontSize: 22 }}>Payment history</div>
        <span style={{ fontSize: 12, color: 'var(--brand-tx)', fontWeight: 600 }}>see all</span>
      </div>

      <div style={{ ...parentPad, marginTop: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {txns.map((t, i) => (
          <div key={i} style={{ ...parentCard, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 4, background: 'var(--s-bg)', border: '0.5px solid var(--s-bd)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon name="check-check" size={16} stroke={2} style={{ color: 'var(--s-ic)' }}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, color: 'var(--n500)', fontWeight: 600, letterSpacing: '0.04em' }}>{t.n}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 2, gap: 8 }}>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{t.d} · {t.r}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 15, fontWeight: 500, color: 'var(--n900)' }}>₹ {t.a}</span>
              </div>
            </div>
            <Icon name="download" size={16} style={{ color: 'var(--n400)' }}/>
          </div>
        ))}
      </div>

      <ParentTabs active="fees"/>
    </div>
  );
};

Object.assign(window, { ParentHome, ParentAttendance, ParentFees });
