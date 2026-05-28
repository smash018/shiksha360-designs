// =================================================================
// EXAMS MODULE — E24 Config · E25 Scope · E26 Schedule · E27 Hall · E28 Marks · E29 Report cards · E30 Analytics
// =================================================================

// -----------------------------------------------------------------
// E24 — Exam Configuration
// -----------------------------------------------------------------
const ScreenE24ExamConfig = () => {
  const examTypes = [
    { k: 'unit',     l: 'Unit Test',  max: 20,  weight: '10% · best 3 of 4', pass: 35, count: 4 },
    { k: 'mid',      l: 'Mid-term',   max: 80,  weight: '25%',                pass: 33, count: 1, current: true },
    { k: 'final',    l: 'Final',      max: 80,  weight: '40%',                pass: 33, count: 1 },
    { k: 'board',    l: 'Board exam', max: 100, weight: 'external',           pass: 33, count: 1 },
    { k: 'pract',    l: 'Practical',  max: 30,  weight: '25%',                pass: 40, count: 1 },
  ];
  const gradeBands = [
    { l: 'A1', from: 91, to: 100 },
    { l: 'A2', from: 81, to: 90 },
    { l: 'B1', from: 71, to: 80 },
    { l: 'B2', from: 61, to: 70 },
    { l: 'C1', from: 51, to: 60 },
    { l: 'C2', from: 41, to: 50 },
    { l: 'D',  from: 33, to: 40 },
    { l: 'E',  from: 0,  to: 32 },
  ];

  return (
    <>
      <FilterBar
        filters={['AY 2026–27', 'CBSE', 'Class IX']}
        stats="5 exam types · 8 grade bands · 4 assessment patterns"
        right={<>
          <Btn kind="secondary" icon="download">export config</Btn>
          <Btn kind="primary">save changes</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 10, marginBottom: 12 }}>
        {examTypes.map(t => (
          <div key={t.k} style={{
            padding: 14, background: 'var(--n0)',
            border: `1px solid ${t.current ? 'var(--brand)' : 'var(--n200)'}`,
            borderRadius: 2, cursor: 'pointer',
            boxShadow: t.current ? '0 0 0 3px var(--brand-lt)' : 'none',
          }}>
            <div className="eyebrow" style={{ color: t.current ? 'var(--brand-tx)' : 'var(--n500)' }}>{t.current ? 'EDITING' : t.l.toUpperCase()}</div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 500, marginTop: 4, color: 'var(--n900)' }}>{t.l}</div>
            <div style={{ fontSize: 11, color: 'var(--n500)', marginTop: 4 }}>{t.count} per year · {t.weight}</div>
            <div style={{ marginTop: 10, display: 'flex', gap: 10, fontFamily: 'var(--f-mono)', fontSize: 11 }}>
              <span><span style={{ color: 'var(--n400)' }}>max</span> {t.max}</span>
              <span><span style={{ color: 'var(--n400)' }}>pass</span> {t.pass}%</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 12 }}>
        <Card title="Mid-term · marks & weightage" subtitle="active config · class IX">
          {[
            ['Maximum marks',  '80', 'integer · per subject'],
            ['Pass percentage','33', '% of maximum'],
            ['Grace marks',    '5',  'max · subject-wise'],
            ['Compartment threshold','2 subjects','below pass · auto-trigger compartment'],
            ['Re-totalling window','7 days from result','parent-raised, teacher-reviewed'],
            ['Best-of rule',   'best 3 of 4 UTs', 'applied to internal assessment'],
          ].map(([k, v, sub], i, arr) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 220px', gap: 12, padding: '8px 0', borderBottom: i < arr.length - 1 ? '1px dashed var(--n100)' : 'none', alignItems: 'center', fontSize: 12 }}>
              <span style={{ color: 'var(--n500)' }}>{k}</span>
              <input className="input" defaultValue={v} style={{ padding: '4px 8px', fontSize: 12 }}/>
              <span style={{ color: 'var(--n500)', fontSize: 11, fontFamily: 'var(--f-mono)' }}>{sub}</span>
            </div>
          ))}
        </Card>

        <Card title="Grade bands · CBSE" subtitle="auto-calculated from marks">
          {gradeBands.map((g, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: i < gradeBands.length - 1 ? '1px dashed var(--n100)' : 'none' }}>
              <span style={{
                fontFamily: 'var(--f-mono)', fontSize: 12, fontWeight: 700,
                color: 'var(--n0)', background: ['#3D5636','#7B9D74','#B5C9B0','#D4890A','#C4453A','#8B1A1A','#5C544C','#1A1512'][i],
                width: 28, textAlign: 'center', padding: '2px 0', borderRadius: 2,
              }}>{g.l}</span>
              <span style={{ flex: 1, fontFamily: 'var(--f-mono)', fontSize: 12 }}>{g.from}–{g.to}</span>
              <span style={{ fontSize: 10, color: 'var(--n500)' }}>%</span>
            </div>
          ))}
        </Card>

        <Card title="Assessment pattern · CCE" subtitle="tabs: FA · SA · Co-Scholastic">
          {[
            { l: 'Formative (FA)', v: 40, c: 'var(--brand)' },
            { l: 'Summative (SA)', v: 60, c: '#7B9D74' },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ fontWeight: 600 }}>{s.l}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 600 }}>{s.v}%</span>
              </div>
              <div className="bar-track" style={{ height: 5, marginTop: 4 }}>
                <div className="bar-fill" style={{ width: `${s.v}%`, background: s.c }}/>
              </div>
            </div>
          ))}
          <div className="eyebrow" style={{ marginTop: 18, marginBottom: 8 }}>CO-SCHOLASTIC</div>
          {[
            { l: 'Work education',     g: 'A' },
            { l: 'Art education',      g: 'B' },
            { l: 'Health & PE',        g: 'A' },
            { l: 'Discipline · attitudes', g: 'A' },
          ].map((c, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 3 ? '1px dashed var(--n100)' : 'none', fontSize: 12 }}>
              <span>{c.l}</span>
              <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--brand-tx)' }}>{c.g}</span>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E25 — Syllabus Scope Mapper
// -----------------------------------------------------------------
const ScreenE25Scope = () => {
  const tree = [
    { c: 'Ch.1 · Motion',                  topics: 5, covered: 5 },
    { c: 'Ch.2 · Force and laws of motion',topics: 4, covered: 4 },
    { c: 'Ch.3 · Gravitation',             topics: 4, covered: 4 },
    { c: 'Ch.4 · Light · refraction',      topics: 5, covered: 2 },
    { c: 'Ch.5 · Work, energy & sound',    topics: 5, covered: 0 },
    { c: 'Ch.6 · Natural resources',       topics: 3, covered: 0 },
  ];
  // Selected for mid-term
  const selected = [true, true, true, true, false, false];
  const totalTopics = tree.reduce((a, t) => a + t.topics, 0);
  const includedTopics = tree.reduce((a, t, i) => selected[i] ? a + t.topics : a, 0);
  const coveredOfIncluded = tree.reduce((a, t, i) => selected[i] ? a + t.covered : a, 0);

  return (
    <>
      <FilterBar
        filters={['Mid-term · IX-B Physics', 'Term 1']}
        stats={`${includedTopics} of ${totalTopics} topics included · ${coveredOfIncluded} covered`}
        right={<>
          <Btn kind="secondary" icon="eye">preview student notice</Btn>
          <Btn kind="primary">publish scope</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Chapters in scope" subtitle="check to include · syllabus tree from E14">
          <table className="tbl">
            <thead><tr><th style={{ width: 36 }}></th><th>Chapter</th><th style={{ textAlign: 'right' }}>Topics</th><th style={{ textAlign: 'right' }}>Covered</th><th>Coverage</th></tr></thead>
            <tbody>
              {tree.map((t, i) => (
                <tr key={i} style={{ opacity: selected[i] ? 1 : 0.55 }}>
                  <td><input type="checkbox" defaultChecked={selected[i]}/></td>
                  <td style={{ fontWeight: 600 }}>{t.c}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{t.topics}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{t.covered}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div className="bar-track" style={{ flex: 1, height: 4 }}>
                        <div className="bar-fill" style={{ width: `${(t.covered / t.topics) * 100}%`, background: t.covered === t.topics ? 'var(--brand)' : 'var(--w-ic)' }}/>
                      </div>
                      <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600 }}>{Math.round((t.covered / t.topics) * 100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Coverage check" subtitle="auto-calculated from in-scope chapters">
          <div style={{ textAlign: 'center', padding: '14px 0' }}>
            <svg viewBox="0 0 132 132" width="132" height="132">
              <circle cx="66" cy="66" r="50" fill="none" stroke="var(--n100)" strokeWidth="14"/>
              <circle cx="66" cy="66" r="50" fill="none" stroke="var(--brand)" strokeWidth="14"
                strokeDasharray={`${(coveredOfIncluded / includedTopics) * 314} 314`}
                strokeDashoffset={78}
                transform="rotate(-90 66 66)" strokeLinecap="round"/>
              <text x="66" y="62" fontSize="22" fontFamily="var(--f-display)" textAnchor="middle" fill="var(--n900)">{Math.round((coveredOfIncluded / includedTopics) * 100)}%</text>
              <text x="66" y="80" fontSize="9" fontFamily="var(--f-mono)" textAnchor="middle" fill="var(--n500)">COVERED</text>
            </svg>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 8 }}>
            <Stat l="Topics in" v={`${includedTopics}`}/>
            <Stat l="Covered"   v={`${coveredOfIncluded}`}/>
            <Stat l="To cover"  v={`${includedTopics - coveredOfIncluded}`}/>
            <Stat l="Days left" v="14"/>
          </div>
          <div className="alert alert-w" style={{ marginTop: 12, padding: '10px 12px', alignItems: 'flex-start' }}>
            <Icon name="alert-triangle" size={14} stroke={2} style={{ color: 'var(--w-ic)', flexShrink: 0, marginTop: 1 }}/>
            <div style={{ fontSize: 11, lineHeight: 1.5 }}>
              <strong>4 topics behind plan.</strong> Activate speed mode on Ch.4 to catch up before exam.
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

const Stat = ({ l, v }) => (
  <div style={{ background: 'var(--n50)', padding: '8px 10px', borderRadius: 2 }}>
    <div style={{ fontSize: 10, color: 'var(--n500)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{l}</div>
    <div style={{ fontFamily: 'var(--f-mono)', fontSize: 16, fontWeight: 600, color: 'var(--n900)' }}>{v}</div>
  </div>
);

// -----------------------------------------------------------------
// E26 — Exam Schedule Builder
// -----------------------------------------------------------------
const ScreenE26Schedule = () => {
  const days = ['Mon 09', 'Tue 10', 'Wed 11', 'Thu 12', 'Fri 13', 'Sat 14'];
  const exams = {
    '0-0': { s: 'Physics',   c: 'IX', r: 'Lab L-3', dur: '2h' },
    '0-2': { s: 'Sanskrit',  c: 'X',  r: '204',     dur: '2h' },
    '1-0': { s: 'Math',      c: 'IX', r: 'Hall',    dur: '3h' },
    '1-2': { s: 'English',   c: 'X',  r: 'Hall',    dur: '3h' },
    '2-0': { s: 'Chemistry', c: 'IX', r: 'Lab L-1', dur: '2h', conflict: 'room L-3 reserved' },
    '3-0': { s: 'English',   c: 'IX', r: 'Hall',    dur: '3h' },
    '3-2': { s: 'Math',      c: 'X',  r: 'Hall',    dur: '3h' },
    '4-0': { s: 'Hindi',     c: 'IX', r: 'Hall',    dur: '3h' },
    '4-2': { s: 'Social',    c: 'X',  r: '204',     dur: '2h' },
    '5-0': { s: 'Biology',   c: 'IX', r: 'Lab L-2', dur: '2h' },
  };
  const slots = ['Morning · 9:00', 'Afternoon · 13:30'];

  return (
    <>
      <FilterBar
        filters={['Mid-term · IX & X', 'Mon 09 – Sat 14 Jun']}
        stats="14 exams scheduled · 2 conflicts · 12 invigilators auto-assigned"
        right={<>
          <Btn kind="secondary" icon="alert-triangle">view conflicts</Btn>
          <Btn kind="primary" icon="lock">freeze schedule</Btn>
        </>}
      />

      <Card title="Schedule grid" subtitle="drag a subject onto a date · auto-checks conflicts" pad={0}>
        <div style={{ display: 'grid', gridTemplateColumns: `100px repeat(${days.length}, 1fr)`, gap: 1, background: 'var(--n200)' }}>
          <div style={{ background: 'var(--n50)', padding: '10px' }}></div>
          {days.map(d => (
            <div key={d} style={{ background: 'var(--n50)', padding: '10px', textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--n700)', fontFamily: 'var(--f-mono)' }}>{d}</div>
          ))}
          {slots.map((slot, si) => (
            <React.Fragment key={slot}>
              <div style={{ background: 'var(--n50)', padding: '14px 10px', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>{slot}</div>
              {days.map((d, di) => {
                const k = `${di}-${si * 2}`;
                const e = exams[k];
                return (
                  <div key={di} style={{ background: 'var(--n0)', padding: 6, minHeight: 80 }}>
                    {e && (
                      <div style={{
                        background: e.conflict ? 'var(--d-bg)' : 'var(--brand-lt)',
                        border: `1px solid ${e.conflict ? 'var(--d-bd)' : 'var(--brand)'}`,
                        borderRadius: 2, padding: '6px 8px', cursor: 'grab',
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 9, fontWeight: 700, color: e.conflict ? 'var(--d-tx)' : 'var(--brand-tx)', background: e.conflict ? 'rgba(196,69,58,0.1)' : 'rgba(61,86,54,0.1)', padding: '1px 4px', borderRadius: 2 }}>Class {e.c}</span>
                          <span style={{ fontFamily: 'var(--f-mono)', fontSize: 9, color: 'var(--n500)' }}>{e.dur}</span>
                        </div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: e.conflict ? 'var(--d-tx)' : 'var(--n900)', marginTop: 4 }}>{e.s}</div>
                        <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 2 }}>{e.r}</div>
                        {e.conflict && <div style={{ fontSize: 9, color: 'var(--d-tx)', marginTop: 4, fontWeight: 600 }}><Icon name="alert-triangle" size={9} stroke={2.4}/> {e.conflict}</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </Card>

      <Card title="Schedule summary" subtitle="sortable · click row to edit slot" style={{ marginTop: 12 }}>
        <table className="tbl">
          <thead><tr><th>Date</th><th>Slot</th><th>Subject</th><th>Class</th><th>Duration</th><th>Room</th><th>Invigilator</th><th>Conflicts</th></tr></thead>
          <tbody>
            {Object.entries(exams).map(([k, e]) => {
              const [di, si] = k.split('-').map(Number);
              return (
                <tr key={k} style={{ background: e.conflict ? 'var(--d-bg)' : 'transparent' }}>
                  <td style={{ fontFamily: 'var(--f-mono)' }}>{days[di]}</td>
                  <td style={{ fontFamily: 'var(--f-mono)' }}>{slots[si / 2] ?? slots[0]}</td>
                  <td style={{ fontWeight: 600 }}>{e.s}</td>
                  <td>{e.c}</td>
                  <td style={{ fontFamily: 'var(--f-mono)' }}>{e.dur}</td>
                  <td style={{ fontFamily: 'var(--f-mono)' }}>{e.r}</td>
                  <td style={{ color: 'var(--n500)', fontSize: 11 }}>auto · 2 teachers</td>
                  <td>{e.conflict ? <Status kind="absent" label={e.conflict}/> : <Status kind="approved" label="ok"/>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
};

// -----------------------------------------------------------------
// E27 — Hall Tickets + Invigilation Roster
// -----------------------------------------------------------------
const ScreenE27Hall = () => {
  const [tab, setTab] = React.useState('tickets');
  return (
    <>
      <FilterBar
        filters={['Mid-term · IX & X', 'Mon 09 – Sat 14 Jun']}
        stats="181 hall tickets generated · 24 invigilators on duty"
        right={<>
          <Btn kind="secondary" icon="download">batch print</Btn>
          <Btn kind="primary" icon="send">distribute to Parent App</Btn>
        </>}
      />

      <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2 }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--n200)', padding: '0 14px' }}>
          {[
            { k: 'tickets', l: 'Hall tickets' },
            { k: 'invig',   l: 'Invigilation roster' },
          ].map(t => {
            const on = t.k === tab;
            return (
              <div key={t.k} onClick={() => setTab(t.k)} style={{
                padding: '12px 16px', cursor: 'pointer', fontSize: 12, fontWeight: on ? 600 : 500,
                color: on ? 'var(--brand-tx)' : 'var(--n500)',
                borderBottom: on ? '2px solid var(--brand)' : '2px solid transparent', marginBottom: -1,
              }}>{t.l}</div>
            );
          })}
        </div>

        {tab === 'tickets' && (
          <div style={{ padding: 14, display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 12 }}>
            <Card title="Hall ticket preview" subtitle="template · OFFICIAL-CBSE">
              <div style={{ background: 'var(--n0)', border: '2px solid var(--n900)', padding: 18, fontFamily: 'var(--f-body)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 600 }}>Modern Public School</div>
                    <div style={{ fontSize: 9, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>SECTOR 14 · VASUNDHARA · GHAZIABAD · CBSE</div>
                  </div>
                  <div style={{ width: 60, height: 70, background: 'var(--n100)', border: '1px dashed var(--n400)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: 'var(--n500)', textAlign: 'center', padding: 4 }}>STUDENT PHOTO</div>
                </div>
                <div style={{ textAlign: 'center', margin: '14px 0', padding: '6px 0', background: 'var(--n900)', color: 'var(--n0)', fontWeight: 700, letterSpacing: '0.1em', fontSize: 12 }}>HALL TICKET · MID-TERM · AY 2026–27</div>

                <table style={{ width: '100%', fontSize: 11, borderCollapse: 'collapse' }}>
                  <tbody>
                    {[
                      ['Student name', 'AANYA SHARMA'],
                      ['Class · Section', 'IX-B · Roll 1'],
                      ['USI', '0432187'],
                      ['Examination centre', 'Block A · Modern Public School'],
                      ['Seat number', 'IX-B-001'],
                    ].map(([k, v]) => (
                      <tr key={k}>
                        <td style={{ padding: '4px 0', color: 'var(--n500)', width: 140 }}>{k}</td>
                        <td style={{ padding: '4px 0', fontWeight: 600, fontFamily: 'var(--f-mono)' }}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--n500)', letterSpacing: '0.1em', marginBottom: 4 }}>EXAM SCHEDULE</div>
                  <table style={{ width: '100%', fontSize: 10, borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ background: 'var(--n100)' }}>
                        <th style={{ padding: 4, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>DATE</th>
                        <th style={{ padding: 4, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>SUBJECT</th>
                        <th style={{ padding: 4, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>TIME</th>
                        <th style={{ padding: 4, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>ROOM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ['Mon 09 Jun', 'Physics',   '09:00–11:00', 'Lab L-3'],
                        ['Tue 10 Jun', 'Math',      '09:00–12:00', 'Hall'],
                        ['Wed 11 Jun', 'Chemistry', '09:00–11:00', 'Lab L-1'],
                        ['Thu 12 Jun', 'English',   '09:00–12:00', 'Hall'],
                        ['Fri 13 Jun', 'Hindi',     '09:00–12:00', 'Hall'],
                        ['Sat 14 Jun', 'Biology',   '09:00–11:00', 'Lab L-2'],
                      ].map((r, i) => (
                        <tr key={i} style={{ borderBottom: '1px dashed var(--n200)' }}>
                          {r.map((c, ci) => <td key={ci} style={{ padding: 4, fontFamily: ci === 0 || ci === 2 || ci === 3 ? 'var(--f-mono)' : 'var(--f-body)' }}>{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between' }}>
                  <div style={{ fontSize: 9, color: 'var(--n500)' }}>
                    <div style={{ height: 30, borderTop: '1px solid var(--n400)', width: 110, marginTop: 18 }}/>
                    Class teacher
                  </div>
                  <div style={{ fontSize: 9, color: 'var(--n500)' }}>
                    <div style={{ height: 30, borderTop: '1px solid var(--n400)', width: 110, marginTop: 18 }}/>
                    Principal
                  </div>
                </div>
              </div>
            </Card>

            <Card title="Distribution & rules" subtitle="hall ticket controls">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { l: 'Auto-assign seat numbers', v: 'roll-order by class' },
                  { l: 'Photo source',             v: 'student profile · latest' },
                  { l: 'Distribution channels',    v: 'Parent App + PDF email' },
                  { l: 'Print batch size',         v: '50 per A4 sheet' },
                  { l: 'Release date',             v: 'Mon 02 Jun · 9:00 am' },
                ].map((r, i) => (
                  <div key={i} style={{ padding: '8px 0', borderBottom: i < 4 ? '1px dashed var(--n100)' : 'none' }}>
                    <div style={{ fontSize: 10, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.1em' }}>{r.l.toUpperCase()}</div>
                    <div style={{ fontSize: 12, color: 'var(--n900)', fontWeight: 500, marginTop: 2 }}>{r.v}</div>
                  </div>
                ))}
              </div>
              <Btn kind="primary" full icon="send" style={{ marginTop: 12 }}>generate · 181 tickets</Btn>
            </Card>
          </div>
        )}

        {tab === 'invig' && (
          <div style={{ padding: 14 }}>
            <table className="tbl">
              <thead><tr><th>Date</th><th>Slot</th><th>Subject</th><th>Room</th><th>Capacity</th><th>Invigilator 1</th><th>Invigilator 2</th><th>Duty count</th></tr></thead>
              <tbody>
                {[
                  { d: 'Mon 09 Jun', t: '09:00', s: 'Physics',   r: 'Lab L-3', cap: 32, i1: 'Mr. Kapoor',         i2: 'Ms. Banerjee',     dc: '1st duty' },
                  { d: 'Mon 09 Jun', t: '13:30', s: 'Sanskrit',  r: '204',     cap: 40, i1: 'Mr. Verma',          i2: 'Ms. Pillai',       dc: '1st · 2nd' },
                  { d: 'Tue 10 Jun', t: '09:00', s: 'Math',      r: 'Hall',    cap: 80, i1: 'Mrs. D\u2019Souza', i2: 'Mr. Khanna',       dc: '1st · 1st' },
                  { d: 'Wed 11 Jun', t: '09:00', s: 'Chemistry', r: 'Lab L-1', cap: 32, i1: 'Mr. Rao',            i2: 'Ms. Iyer',          dc: '1st · 2nd' },
                  { d: 'Thu 12 Jun', t: '09:00', s: 'English',   r: 'Hall',    cap: 80, i1: 'Ms. Pillai',         i2: 'Mr. Khanna',       dc: '2nd · 2nd' },
                  { d: 'Fri 13 Jun', t: '09:00', s: 'Hindi',     r: 'Hall',    cap: 80, i1: 'Ms. Iyer',           i2: 'Mr. Verma',         dc: '3rd · 2nd' },
                  { d: 'Sat 14 Jun', t: '09:00', s: 'Biology',   r: 'Lab L-2', cap: 32, i1: 'Mr. Kapoor',         i2: 'Mrs. D\u2019Souza', dc: '2nd · 2nd' },
                ].map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontFamily: 'var(--f-mono)' }}>{r.d}</td>
                    <td style={{ fontFamily: 'var(--f-mono)' }}>{r.t}</td>
                    <td style={{ fontWeight: 600 }}>{r.s}</td>
                    <td style={{ fontFamily: 'var(--f-mono)' }}>{r.r}</td>
                    <td style={{ fontFamily: 'var(--f-mono)' }}>{r.cap}</td>
                    <td>{r.i1}</td>
                    <td>{r.i2}</td>
                    <td style={{ color: 'var(--n500)', fontSize: 11 }}>{r.dc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <Btn kind="secondary" icon="refresh">re-balance auto</Btn>
              <Btn kind="ghost">manual override</Btn>
              <Btn kind="ghost" style={{ marginLeft: 'auto' }} icon="download">print roster</Btn>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E28 — Marks Pipeline
// -----------------------------------------------------------------
const ScreenE28Marks = () => {
  const rows = [
    { c: 'IX-A', s: 'Physics',     t: 'Ms. Iyer',          state: 'locked',    pct: 100, end: 'sealed 12 May' },
    { c: 'IX-A', s: 'Math',        t: 'Mr. Rao',           state: 'review',    pct: 100, end: 'HoD review · 2 outliers' },
    { c: 'IX-B', s: 'Physics',     t: 'Ms. Iyer',          state: 'submitted', pct: 100, end: 'awaiting HoD' },
    { c: 'IX-B', s: 'Math',        t: 'Mr. Rao',           state: 'progress',  pct: 86,  end: 'closes in 2d 14h' },
    { c: 'IX-B', s: 'English',     t: 'Mrs. D\u2019Souza', state: 'not_started', pct: 0,  end: 'opens Tue 03 Jun' },
    { c: 'IX-B', s: 'Hindi',       t: 'Ms. Banerjee',      state: 'progress',  pct: 64,  end: 'closes in 2d 14h' },
    { c: 'IX-B', s: 'Social',      t: 'Mr. Verma',         state: 'submitted', pct: 100, end: 'awaiting HoD' },
    { c: 'X-A',  s: 'Physics',     t: 'Ms. Iyer',          state: 'locked',    pct: 100, end: 'sealed 14 May' },
    { c: 'X-A',  s: 'Math',        t: 'Mr. Rao',           state: 'progress',  pct: 45,  end: 'closes in 3d 6h' },
    { c: 'X-A',  s: 'Chemistry',   t: 'Mr. Kapoor',        state: 'review',    pct: 100, end: 'HoD review' },
  ];
  const stateMap = {
    locked:      ['locked',     'locked',         'l'],
    review:      ['review',     'HoD review',     'i'],
    submitted:   ['submitted',  'submitted',      's'],
    progress:    ['pending',    'in progress',    'w'],
    not_started: ['absent',     'not started',    'n'],
  };
  const [selected, setSelected] = React.useState(null);

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="LOCKED"        big="32" unit="/ 96" delta="33% sealed"           deltaKind="l" icon="lock"/>
        <Metric eyebrow="UNDER REVIEW"  big="14" unit="" delta="HoDs reviewing"          deltaKind="i" icon="clock"/>
        <Metric eyebrow="SUBMITTED"     big="18" unit="" delta="awaiting review"          deltaKind="s" icon="check-check"/>
        <Metric eyebrow="IN PROGRESS"   big="22" unit="" delta="teachers entering"        deltaKind="w" icon="hourglass"/>
        <Metric eyebrow="NOT STARTED"   big="10" unit="" delta="windows open later"       deltaKind="d" icon="alert-triangle"/>
      </div>

      <Card title="Marks pipeline · class IX & X · Mid-term" subtitle="click a row for marks table" pad={0}>
        <table className="tbl">
          <thead><tr>
            <th>Class</th><th>Subject</th><th>Teacher</th><th>Status</th>
            <th>Progress</th><th>Window</th><th style={{ textAlign: 'right' }}>Actions</th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} onClick={() => setSelected(r)} style={{ cursor: 'pointer', background: selected === r ? 'var(--brand-lt)' : 'transparent' }}>
                <td><Chip kind="n">{r.c}</Chip></td>
                <td style={{ fontWeight: 600 }}>{r.s}</td>
                <td style={{ color: 'var(--n600)' }}>{r.t}</td>
                <td><Status kind={stateMap[r.state][0]} label={stateMap[r.state][1]}/></td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div className="bar-track" style={{ width: 80, height: 4 }}>
                      <div className="bar-fill" style={{ width: `${r.pct}%`, background: r.state === 'locked' ? 'var(--l-ic)' : r.pct === 100 ? 'var(--s-ic)' : 'var(--brand)' }}/>
                    </div>
                    <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11 }}>{r.pct}%</span>
                  </div>
                </td>
                <td style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{r.end}</td>
                <td style={{ textAlign: 'right' }}>
                  {r.state === 'review' && <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>lock marks</Btn>}
                  {r.state === 'submitted' && <Btn kind="secondary" style={{ padding: '3px 8px', fontSize: 11 }}>review</Btn>}
                  {r.state === 'progress' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>nudge</Btn>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Marks table · IX-A · Math (HoD review)" subtitle="2 outliers flagged · class avg 67.4 · last yr 71.2">
          <table className="tbl">
            <thead><tr><th>Roll</th><th>Student</th><th style={{ textAlign: 'right' }}>Theory /60</th><th style={{ textAlign: 'right' }}>Internal /20</th><th style={{ textAlign: 'right' }}>Total /80</th><th>Grade</th><th>Flag</th></tr></thead>
            <tbody>
              {[
                { r: 1, n: 'Aarav Pandey',    t: 54, ia: 18, fl: null },
                { r: 2, n: 'Ananya Kapoor',   t: 58, ia: 20, fl: null },
                { r: 3, n: 'Dev Mehra',       t: 22, ia: 12, fl: 'outlier' },
                { r: 4, n: 'Diya Verma',      t: 50, ia: 17, fl: null },
                { r: 5, n: 'Ishaan Roy',      t: 58, ia: 19, fl: null },
                { r: 6, n: 'Karthik N.',      t: 78, ia: 22, fl: 'over-max' },
                { r: 7, n: 'Mira Iyer',       t: 52, ia: 18, fl: null },
                { r: 8, n: 'Naina Bose',      t: 48, ia: 16, fl: null },
              ].map((s, i) => {
                const total = s.t + s.ia;
                const g = total >= 73 ? 'A1' : total >= 65 ? 'A2' : total >= 57 ? 'B1' : total >= 49 ? 'B2' : total >= 41 ? 'C1' : total >= 33 ? 'C2' : 'D';
                return (
                  <tr key={i} style={{ background: s.fl ? 'var(--d-bg)' : 'transparent' }}>
                    <td style={{ fontFamily: 'var(--f-mono)', color: 'var(--n500)' }}>#{s.r}</td>
                    <td>{s.n}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{s.t}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{s.ia}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700 }}>{total}</td>
                    <td><Chip kind={total >= 65 ? 's' : total >= 49 ? 'i' : 'w'}>{g}</Chip></td>
                    <td>
                      {s.fl === 'outlier'  && <Status kind="absent" label="3σ below class"/>}
                      {s.fl === 'over-max' && <Status kind="absent" label="over maximum"/>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        <Card title="Audit trail" subtitle="every edit timestamped">
          {[
            { who: 'Mr. Rao',  t: 'Submitted marks for IX-A · Math', w: '12 May 11:22am' },
            { who: 'System',   t: '2 outliers flagged (Dev, Karthik)', w: '12 May 11:22am' },
            { who: 'Ms. Iyer', t: 'Opened for HoD review',           w: '12 May 14:08pm' },
            { who: 'Mr. Rao',  t: 'Edited Dev Mehra · 22 → 34 (re-checked paper)', w: '13 May 10:01am' },
          ].map((n, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, padding: '8px 0', borderBottom: i < 3 ? '1px dashed var(--n100)' : 'none' }}>
              <div style={{ width: 4, alignSelf: 'stretch', background: 'var(--brand)', borderRadius: 1 }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontWeight: 700, color: 'var(--n700)' }}>{n.who}</span>
                  <span>{n.w}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--n900)', marginTop: 2 }}>{n.t}</div>
              </div>
            </div>
          ))}
          <div className="alert alert-l" style={{ marginTop: 12, padding: '10px 12px', alignItems: 'flex-start' }}>
            <Icon name="lock" size={14} stroke={2} style={{ color: 'var(--l-ic)', flexShrink: 0, marginTop: 1 }}/>
            <div style={{ fontSize: 11, lineHeight: 1.5 }}>
              <strong>Lock action requires Principal sign-off.</strong> Once locked, edits are blocked and report cards are eligible to generate.
            </div>
          </div>
          <Btn kind="primary" icon="lock" full style={{ marginTop: 10 }}>request lock · Principal</Btn>
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E29 — Report Card Generator
// -----------------------------------------------------------------
const ScreenE29ReportCard = () => (
  <>
    <FilterBar
      filters={['CBSE template', 'Mid-term', 'Class IX-B', 'Aanya Sharma']}
      stats="40 cards ready · 8 awaiting marks lock"
      right={<>
        <Btn kind="secondary" icon="eye">preview pdf</Btn>
        <Btn kind="secondary" icon="download">bulk export</Btn>
        <Btn kind="primary" icon="send">distribute to Parent App</Btn>
      </>}
    />

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 12 }}>
      <Card title="Report card · live preview" subtitle="data populated from locked marks">
        <div style={{ background: 'var(--n0)', border: '2px solid var(--n900)', padding: 24, fontFamily: 'var(--f-body)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: 22, fontWeight: 600 }}>Modern Public School</div>
              <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>Sector 14 · Vasundhara · Ghaziabad · Affiliated to CBSE</div>
            </div>
            <div style={{ width: 60, height: 60, border: '2px solid var(--n900)', background: 'var(--brand)', color: 'var(--n0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-display)', fontSize: 28, fontStyle: 'italic' }}>s</div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 14, padding: '6px 0', background: 'var(--n900)', color: 'var(--n0)', fontWeight: 700, letterSpacing: '0.12em', fontSize: 12 }}>
            REPORT CARD · MID-TERM · AY 2026–27
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 80px', gap: 18, marginTop: 14, fontSize: 11 }}>
            <div>
              {[['Student','AANYA SHARMA'],['USI','0432187'],['Class · Section','IX-B'],['Roll No','1']].map(([k,v]) => (
                <div key={k} style={{ display: 'flex', gap: 10, padding: '3px 0' }}><span style={{ color: 'var(--n500)', width: 90 }}>{k}</span><span style={{ fontWeight: 600, fontFamily: 'var(--f-mono)' }}>{v}</span></div>
              ))}
            </div>
            <div>
              {[['Date of birth','12 AUG 2011'],['Father','MR. R. SHARMA'],['Mother','MRS. P. SHARMA'],['Attendance','94%']].map(([k,v]) => (
                <div key={k} style={{ display: 'flex', gap: 10, padding: '3px 0' }}><span style={{ color: 'var(--n500)', width: 90 }}>{k}</span><span style={{ fontWeight: 600, fontFamily: 'var(--f-mono)' }}>{v}</span></div>
              ))}
            </div>
            <div style={{ width: 64, height: 76, background: 'var(--n100)', border: '1px dashed var(--n400)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: 'var(--n500)' }}>PHOTO</div>
          </div>

          <div style={{ marginTop: 14, fontSize: 9, fontWeight: 700, color: 'var(--n500)', letterSpacing: '0.1em' }}>SCHOLASTIC AREAS</div>
          <table style={{ width: '100%', fontSize: 10, borderCollapse: 'collapse', marginTop: 4 }}>
            <thead>
              <tr style={{ background: 'var(--n100)' }}>
                <th style={{ padding: 5, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>SUBJECT</th>
                <th style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)' }}>FA /20</th>
                <th style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)' }}>SA /80</th>
                <th style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)' }}>TOTAL /100</th>
                <th style={{ padding: 5, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>GRADE</th>
                <th style={{ padding: 5, textAlign: 'left', fontFamily: 'var(--f-mono)' }}>RANK</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['English',        18, 71, 'A2', 3],
                ['Hindi',          17, 64, 'B1', 8],
                ['Mathematics',    19, 75, 'A1', 2],
                ['Science',        20, 78, 'A1', 1],
                ['Social Studies', 16, 62, 'B1', 12],
                ['Sanskrit',       18, 66, 'A2', 5],
              ].map((r, i) => (
                <tr key={i} style={{ borderBottom: '1px dashed var(--n200)' }}>
                  <td style={{ padding: 5, fontWeight: 600 }}>{r[0]}</td>
                  <td style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r[1]}</td>
                  <td style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r[2]}</td>
                  <td style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700 }}>{r[1] + r[2]}</td>
                  <td style={{ padding: 5, fontFamily: 'var(--f-mono)', fontWeight: 700 }}>{r[3]}</td>
                  <td style={{ padding: 5, fontFamily: 'var(--f-mono)' }}>{r[4]}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ background: 'var(--n50)', borderTop: '1.5px solid var(--n400)' }}>
                <td style={{ padding: 5, fontWeight: 700 }}>TOTAL</td>
                <td style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700 }}>108/120</td>
                <td style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700 }}>416/480</td>
                <td style={{ padding: 5, textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700 }}>524/600 · 87.3%</td>
                <td style={{ padding: 5, fontFamily: 'var(--f-mono)', fontWeight: 700 }}>A2</td>
                <td style={{ padding: 5, fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--brand-tx)' }}>3</td>
              </tr>
            </tfoot>
          </table>

          <div style={{ marginTop: 14, fontSize: 9, fontWeight: 700, color: 'var(--n500)', letterSpacing: '0.1em' }}>CO-SCHOLASTIC</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginTop: 4, fontSize: 11 }}>
            {[['Work edu','A'],['Art edu','B'],['Health & PE','A'],['Discipline','A']].map(([k,v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 8px', background: 'var(--n50)', borderRadius: 2 }}>
                <span>{k}</span><span style={{ fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--brand-tx)' }}>{v}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 14, padding: 10, background: 'var(--n50)', fontSize: 11, lineHeight: 1.5 }}>
            <strong>Class teacher's remarks:</strong> Aanya is a focused and disciplined student. Her performance in Science and Mathematics is consistently excellent. Encouraged to participate more in class discussions.
          </div>

          <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--n500)' }}>
            <div><div style={{ borderTop: '1px solid var(--n400)', width: 100, marginTop: 24 }}/>Class Teacher</div>
            <div><div style={{ borderTop: '1px solid var(--n400)', width: 100, marginTop: 24 }}/>Examination Cell</div>
            <div><div style={{ borderTop: '1px solid var(--n400)', width: 100, marginTop: 24 }}/>Principal</div>
          </div>
        </div>
      </Card>

      <Card title="Template & options" subtitle="board-specific">
        <div style={{ marginBottom: 14 }}>
          <div className="eyebrow" style={{ marginBottom: 6 }}>TEMPLATE</div>
          {[
            { l: 'CBSE Mid-term', on: true },
            { l: 'CBSE Final',    on: false },
            { l: 'ICSE',          on: false },
            { l: 'State Board',   on: false },
          ].map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 2, background: t.on ? 'var(--brand-lt)' : 'transparent', border: t.on ? '1px solid var(--brand)' : '1px solid transparent', marginBottom: 4, cursor: 'pointer' }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, border: `2px solid ${t.on ? 'var(--brand)' : 'var(--n300)'}`, background: t.on ? 'var(--brand)' : 'transparent' }}/>
              <span style={{ fontSize: 12, fontWeight: 600, color: t.on ? 'var(--brand-tx)' : 'var(--n700)' }}>{t.l}</span>
            </div>
          ))}
        </div>

        <div className="eyebrow" style={{ marginBottom: 6 }}>INCLUDE</div>
        {[
          ['Student photo',  true],
          ['Co-scholastic',  true],
          ['Class rank',     true],
          ['Attendance %',   true],
          ['Teacher remarks',true],
          ['Subject-wise trend', false],
        ].map(([l, on], i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0', fontSize: 12 }}>
            <input type="checkbox" defaultChecked={on}/>
            <span style={{ color: 'var(--n800)' }}>{l}</span>
          </div>
        ))}

        <div className="alert alert-l" style={{ marginTop: 16, padding: '10px 12px', alignItems: 'flex-start' }}>
          <Icon name="lock" size={14} stroke={2} style={{ color: 'var(--l-ic)', flexShrink: 0, marginTop: 1 }}/>
          <div style={{ fontSize: 11, lineHeight: 1.5 }}>
            Cards are released only after <strong>all subjects are locked</strong>. 8 of 48 still pending.
          </div>
        </div>
      </Card>
    </div>
  </>
);

// -----------------------------------------------------------------
// E30 — Exam Analytics
// -----------------------------------------------------------------
const ScreenE30Analytics = () => {
  const histogram = [1, 3, 6, 12, 18, 24, 22, 16, 8, 4]; // marks bins
  const subjects = [
    { s: 'Mathematics', pass: 94, avg: 71, hi: 96, lo: 28 },
    { s: 'Science',     pass: 96, avg: 74, hi: 98, lo: 32 },
    { s: 'English',     pass: 98, avg: 76, hi: 95, lo: 41 },
    { s: 'Hindi',       pass: 92, avg: 68, hi: 91, lo: 33 },
    { s: 'Social',      pass: 88, avg: 65, hi: 90, lo: 22 },
  ];
  const atRisk = [
    { n: 'Aryan Kapoor',  c: 'X-A',   d: -12, fail: 2 },
    { n: 'Dev Mehra',     c: 'IX-A',  d: -8,  fail: 1 },
    { n: 'Vivaan Sethi',  c: 'XI-Hum',d: -15, fail: 3 },
    { n: 'Aditi Bhatt',   c: 'X-B',   d: -7,  fail: 1 },
  ];

  return (
    <>
      <FilterBar
        filters={['Mid-term', 'Class IX', 'All sections']}
        stats="247 students · class avg 71.4 · pass rate 93.5%"
        right={<>
          <Btn kind="secondary" icon="download">export pdf</Btn>
          <Btn kind="primary" icon="alert-triangle">trigger remedial</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12 }}>
        <Card title="Marks distribution · Class IX · all subjects" subtitle="bin width = 10 · n = 247">
          <svg viewBox="0 0 600 200" width="100%" height="200">
            <line x1="40" y1="180" x2="600" y2="180" stroke="var(--n300)"/>
            <line x1="40" y1="20" x2="40" y2="180" stroke="var(--n300)"/>
            {histogram.map((v, i) => {
              const max = Math.max(...histogram);
              const bw = 540 / histogram.length;
              const h = (v / max) * 150;
              const isPeak = v === max;
              return (
                <g key={i}>
                  <rect x={40 + i * bw + 4} y={180 - h} width={bw - 8} height={h} fill={isPeak ? 'var(--brand)' : 'var(--brand-lt)'} stroke={isPeak ? 'var(--brand-dk)' : 'var(--brand)'}/>
                  <text x={40 + i * bw + bw / 2} y={195} fontSize="9" textAnchor="middle" fill="var(--n500)" fontFamily="var(--f-mono)">{i * 10}–{i * 10 + 9}</text>
                  <text x={40 + i * bw + bw / 2} y={180 - h - 4} fontSize="10" textAnchor="middle" fill="var(--n900)" fontFamily="var(--f-mono)" fontWeight="600">{v}</text>
                </g>
              );
            })}
            <text x="600" y="195" fontSize="9" textAnchor="end" fill="var(--n500)" fontFamily="var(--f-mono)">marks bin →</text>
          </svg>
        </Card>

        <Card title="Subject performance" subtitle="pass % & class average">
          <table className="tbl" style={{ fontSize: 11 }}>
            <thead><tr><th>Subject</th><th style={{ textAlign: 'right' }}>Pass %</th><th style={{ textAlign: 'right' }}>Avg</th><th style={{ textAlign: 'right' }}>Hi</th><th style={{ textAlign: 'right' }}>Lo</th></tr></thead>
            <tbody>
              {subjects.map((s, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{s.s}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}><Chip kind={s.pass >= 95 ? 's' : s.pass >= 90 ? 'i' : 'w'}>{s.pass}%</Chip></td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{s.avg}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', color: 'var(--s-tx)' }}>{s.hi}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', color: 'var(--d-tx)' }}>{s.lo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Card title="Trend across terms · class IX-B" subtitle="averages · 3 terms · CCE rollup">
          <svg viewBox="0 0 500 180" width="100%" height="180">
            <line x1="40" y1="160" x2="490" y2="160" stroke="var(--n300)"/>
            <line x1="40" y1="20" x2="40" y2="160" stroke="var(--n300)"/>
            <polyline fill="none" stroke="var(--brand)" strokeWidth="2"
              points="60,110 180,90 300,75 420,65"/>
            {[['UT1', 60, 110, 64], ['UT2', 180, 90, 70], ['Mid', 300, 75, 74], ['UT3', 420, 65, 78]].map(([l, x, y, v], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="4" fill="var(--n0)" stroke="var(--brand)" strokeWidth="2"/>
                <text x={x} y={y - 10} fontSize="11" textAnchor="middle" fill="var(--n900)" fontWeight="700" fontFamily="var(--f-mono)">{v}</text>
                <text x={x} y={175} fontSize="10" textAnchor="middle" fill="var(--n500)" fontFamily="var(--f-mono)">{l}</text>
              </g>
            ))}
            <text x="40" y="14" fontSize="9" fill="var(--n500)" fontFamily="var(--f-mono)">class avg</text>
          </svg>
        </Card>

        <Card title="At-risk students" subtitle="declining trend · failing subjects" action="trigger remedial →">
          {atRisk.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--d-bg)', borderRadius: 2, marginBottom: 6 }}>
              <Avatar initials={s.n.split(' ').map(w => w[0]).join('')} size={28} tone="d"/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{s.n}</div>
                <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{s.c} · {s.fail} failing · trend {s.d}%</div>
              </div>
              <Btn kind="danger" style={{ padding: '3px 8px', fontSize: 11 }}>plan</Btn>
            </div>
          ))}
        </Card>
      </div>

      <Card title="Recheck request queue" subtitle="parent-raised · teacher review pending" style={{ marginTop: 12 }}>
        <table className="tbl">
          <thead><tr><th>Filed</th><th>Student</th><th>Subject</th><th>Reason</th><th>Reviewer</th><th>Decision</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
          <tbody>
            {[
              { f: '24 May', n: 'Riya Saxena',    s: 'Math',    r: 'Q5 part b not counted',  rev: 'Mr. Rao',          d: 'no change' },
              { f: '23 May', n: 'Kabir Patel',    s: 'Physics', r: 'Final answer correct, marks not given', rev: 'Ms. Iyer', d: 'updated · +4' },
              { f: '22 May', n: 'Diya Nair',      s: 'English', r: 'Spelling marked wrong',  rev: 'Mrs. D\u2019Souza', d: 'pending' },
            ].map((r, i) => (
              <tr key={i}>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.f}</td>
                <td style={{ fontWeight: 600 }}>{r.n}</td>
                <td>{r.s}</td>
                <td style={{ color: 'var(--n600)', fontSize: 11 }}>{r.r}</td>
                <td>{r.rev}</td>
                <td>
                  {r.d === 'pending'  && <Status kind="pending" label="pending"/>}
                  {r.d === 'no change'&& <Status kind="approved" label="no change"/>}
                  {r.d === 'updated · +4' && <Status kind="approved" label="marks updated · +4"/>}
                </td>
                <td style={{ textAlign: 'right' }}>{r.d === 'pending' && <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>review</Btn>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
};

Object.assign(window, { ScreenE24ExamConfig, ScreenE25Scope, ScreenE26Schedule, ScreenE27Hall, ScreenE28Marks, ScreenE29ReportCard, ScreenE30Analytics });
