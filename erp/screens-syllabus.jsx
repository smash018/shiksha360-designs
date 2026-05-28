// =================================================================
// SYLLABUS MODULE — E13 Subjects · E14 Builder · E15 Calendar · E16 Pacing · E17 Reviews · E18 Health
// =================================================================

// -----------------------------------------------------------------
// E13 — Grade & Subject Configuration (tree)
// -----------------------------------------------------------------
const ScreenE13Subjects = () => {
  const [expanded, setExpanded] = React.useState({ 'cbse': true, 'cbse-ix': true });
  const tree = [
    { id: 'cbse', l: 'CBSE Board', kind: 'board', children: [
      { id: 'cbse-vi',  l: 'Grade VI · 3 sections',  kind: 'grade',  count: 124 },
      { id: 'cbse-vii', l: 'Grade VII · 3 sections', kind: 'grade',  count: 130 },
      { id: 'cbse-viii',l: 'Grade VIII · 2 sections',kind: 'grade',  count: 82 },
      { id: 'cbse-ix',  l: 'Grade IX · 3 sections',  kind: 'grade',  count: 99,
        children: [
          { id: 'phy', l: 'Physics',          med: 'English', t: 'Ms. Iyer',     p: 5 },
          { id: 'che', l: 'Chemistry',        med: 'English', t: 'Mr. Kapoor',   p: 4 },
          { id: 'bio', l: 'Biology',          med: 'English', t: 'Ms. Pillai',   p: 4 },
          { id: 'mat', l: 'Mathematics',      med: 'English', t: 'Mr. Rao',      p: 6 },
          { id: 'eng', l: 'English',          med: 'English', t: 'Mrs. D\u2019Souza', p: 5 },
          { id: 'hin', l: 'Hindi',            med: 'Hindi',   t: 'Ms. Banerjee', p: 4 },
          { id: 'soc', l: 'Social Studies',   med: 'English', t: 'Mr. Verma',    p: 4 },
          { id: 'pe',  l: 'Physical Education', med: 'English', t: 'Mr. Khanna',  p: 2 },
        ]
      },
      { id: 'cbse-x',   l: 'Grade X · 2 sections', kind: 'grade',  count: 82 },
      { id: 'cbse-xi',  l: 'Grade XI · 3 streams',  kind: 'grade',  count: 132 },
      { id: 'cbse-xii', l: 'Grade XII · 2 streams', kind: 'grade',  count: 66 },
    ]},
  ];

  const renderNode = (n, depth = 0) => {
    const isOpen = expanded[n.id];
    return (
      <div key={n.id}>
        <div onClick={() => setExpanded(e => ({ ...e, [n.id]: !e[n.id] }))} style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 12px 8px ' + (12 + depth * 18) + 'px',
          cursor: 'pointer', borderBottom: '1px solid var(--n100)',
          background: depth === 0 ? 'var(--n50)' : 'transparent',
        }}>
          {n.children && <Icon name={isOpen ? 'chevron-down' : 'chevron-right'} size={12} style={{ color: 'var(--n500)' }}/>}
          {!n.children && <span style={{ width: 12 }}/>}
          <Icon name={depth === 0 ? 'building' : depth === 1 ? 'graduation' : 'book-open'} size={13} stroke={1.8} style={{ color: depth === 0 ? 'var(--brand)' : 'var(--n500)' }}/>
          <span style={{ fontSize: 12, fontWeight: depth <= 1 ? 600 : 500, color: 'var(--n900)' }}>{n.l}</span>
          {n.count && <span style={{ marginLeft: 'auto', fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{n.count} students</span>}
        </div>
        {n.children && isOpen && n.children.map(c => renderNode(c, depth + 1))}
      </div>
    );
  };

  return (
    <>
      <FilterBar
        filters={['CBSE Board', 'AY 2026–27']}
        stats="1 board · 7 grades · 38 subjects · 681 students"
        right={<>
          <Btn kind="secondary" icon="download">export structure</Btn>
          <Btn kind="primary" icon="plus">add subject</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Board → Grade → Subject" subtitle="click to expand · inline edit · drag to reorder" pad={0}>
          {tree.map(n => renderNode(n))}

          {expanded['cbse-ix'] && (
            <div style={{ padding: 12, background: 'var(--n50)', borderTop: '1px solid var(--n200)' }}>
              <div style={{ fontSize: 11, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8 }}>GRADE IX · SUBJECTS</div>
              <table className="tbl">
                <thead><tr><th>Subject</th><th>Medium</th><th>Teacher</th><th style={{ textAlign: 'right' }}>Periods/week</th><th></th></tr></thead>
                <tbody>
                  {tree[0].children[3].children.map((s, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{s.l}</td>
                      <td>
                        <select className="input" style={{ padding: '2px 8px', fontSize: 11, width: 'auto' }} defaultValue={s.med}>
                          <option>English</option><option>Hindi</option><option>Regional</option>
                        </select>
                      </td>
                      <td style={{ color: 'var(--n600)' }}>{s.t}</td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>{s.p}</td>
                      <td style={{ textAlign: 'right' }}><Btn kind="ghost" style={{ padding: '2px 7px', fontSize: 11 }}>edit</Btn></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card title="Teacher mapping summary" subtitle="who teaches what · IX-B selected">
          {tree[0].children[3].children.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: i < 7 ? '1px dashed var(--n100)' : 'none' }}>
              <span style={{ width: 6, height: 24, background: ['#3D5636','#4A6FA5','#5A4DB5','#D4890A','#C4453A','#3D8B37','#1E3A5F','#5C544C'][i], borderRadius: 1 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{s.l}</div>
                <div style={{ fontSize: 10, color: 'var(--n500)' }}>{s.t}</div>
              </div>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{s.p}/wk</span>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E14 — Syllabus Builder (nested accordion)
// -----------------------------------------------------------------
const ScreenE14Builder = () => {
  const chapters = [
    { id: 1, t: 'Motion', periods: 12, topics: [
      { t: 'Distance and displacement', p: 2, r: 3 },
      { t: 'Uniform and non-uniform motion', p: 2, r: 4 },
      { t: 'Acceleration', p: 3, r: 5 },
      { t: 'Graphical representation', p: 3, r: 2 },
      { t: 'Equations of motion', p: 2, r: 6 },
    ]},
    { id: 2, t: 'Force and laws of motion', periods: 10, topics: [
      { t: 'Newton\u2019s first law', p: 2, r: 3 },
      { t: 'Newton\u2019s second law', p: 3, r: 4 },
      { t: 'Newton\u2019s third law', p: 2, r: 2 },
      { t: 'Conservation of momentum', p: 3, r: 5 },
    ]},
    { id: 3, t: 'Gravitation', periods: 8, topics: [
      { t: 'Universal law of gravitation', p: 2, r: 3 },
      { t: 'Free fall', p: 2, r: 2 },
      { t: 'Mass and weight', p: 2, r: 1 },
      { t: 'Buoyancy', p: 2, r: 3 },
    ]},
    { id: 4, t: 'Light · refraction', periods: 14, topics: [
      { t: 'Refraction at plane surfaces', p: 2, r: 2 },
      { t: 'Refractive index · Snell\u2019s law', p: 3, r: 4 },
      { t: 'Refraction by lenses', p: 4, r: 5 },
      { t: 'Power of a lens', p: 2, r: 2 },
      { t: 'Lab observations', p: 3, r: 3 },
    ]},
    { id: 5, t: 'Work, energy & sound', periods: 12, topics: [] },
  ];
  const [openId, setOpenId] = React.useState(4);

  return (
    <>
      <FilterBar
        filters={['Grade IX · Physics', 'CBSE', 'AY 2026–27']}
        stats="5 chapters · 56 periods · 80% of term"
        right={<>
          <Btn kind="secondary" icon="download">import csv</Btn>
          <Btn kind="secondary" icon="eye">preview teacher view</Btn>
          <Btn kind="primary" icon="lock">publish syllabus</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Chapter → Topic → Subtopic" subtitle="drag handle to reorder · click chapter to expand">
          {chapters.map((ch, i) => {
            const open = openId === ch.id;
            return (
              <div key={ch.id} style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, marginBottom: 6 }}>
                <div onClick={() => setOpenId(open ? null : ch.id)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', cursor: 'pointer' }}>
                  <span style={{ color: 'var(--n400)', cursor: 'grab', fontSize: 13 }}>⋮⋮</span>
                  <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, fontWeight: 600, color: 'var(--brand-tx)', background: 'var(--brand-lt)', padding: '2px 7px', borderRadius: 2 }}>Ch {ch.id}</span>
                  <span style={{ fontWeight: 600, color: 'var(--n900)' }}>{ch.t}</span>
                  <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>
                    <span>{ch.topics.length} topics</span>
                    <span>{ch.periods} periods</span>
                  </span>
                  <Icon name={open ? 'chevron-down' : 'chevron-right'} size={13} style={{ color: 'var(--n500)' }}/>
                </div>
                {open && (
                  <div style={{ padding: '0 14px 12px 38px', borderTop: '1px solid var(--n100)' }}>
                    {ch.topics.map((tp, ti) => (
                      <div key={ti} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: ti < ch.topics.length - 1 ? '1px dashed var(--n100)' : 'none' }}>
                        <span style={{ color: 'var(--n400)', cursor: 'grab', fontSize: 12 }}>⋮⋮</span>
                        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)', width: 30 }}>{ch.id}.{ti + 1}</span>
                        <span style={{ flex: 1, fontSize: 12, color: 'var(--n900)' }}>{tp.t}</span>
                        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)' }}>{tp.p} periods</span>
                        <span className="badge badge-n" style={{ fontSize: 10 }}><Icon name="paperclip" size={10}/> {tp.r}</span>
                      </div>
                    ))}
                    {ch.topics.length === 0 && (
                      <div style={{ padding: '12px 0', textAlign: 'center', fontSize: 12, color: 'var(--n500)' }}>
                        No topics yet · <span style={{ color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }}>add the first topic</span>
                      </div>
                    )}
                    {ch.topics.length > 0 && (
                      <div style={{ marginTop: 8 }}>
                        <Btn kind="ghost" icon="plus" style={{ fontSize: 11 }}>add topic</Btn>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          <Btn kind="secondary" icon="plus" style={{ marginTop: 4 }}>add chapter</Btn>
        </Card>

        <Card title="Resource library" subtitle="attached to selected topic" pad={0}>
          <div style={{ padding: 14 }}>
            <div className="eyebrow">FOR · CH 4 · REFRACTION BY LENSES</div>
            <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { n: 'Lens-ray-diagrams.pdf', s: '1.2 MB · PDF',  k: 'paperclip' },
                { n: 'Snell\u2019s law worksheet.pdf', s: '420 KB · PDF', k: 'paperclip' },
                { n: 'Light refraction · NCERT video', s: '12 min · YouTube', k: 'eye' },
                { n: 'Sample problems · 25 questions', s: '380 KB · DOCX', k: 'paperclip' },
                { n: 'Lab procedure · concave lens', s: '210 KB · PDF', k: 'paperclip' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', background: 'var(--n50)', borderRadius: 2 }}>
                  <Icon name={r.k} size={12} stroke={1.8} style={{ color: 'var(--n500)' }}/>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--n900)' }}>{r.n}</div>
                    <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{r.s}</div>
                  </div>
                </div>
              ))}
              <Btn kind="secondary" icon="plus" style={{ marginTop: 4 }} full>upload resource</Btn>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E15 — Academic Calendar
// -----------------------------------------------------------------
const ScreenE15Calendar = () => {
  const months = ['APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR'];
  // Each month gets 30 cells; populate with event types per day
  // types: 0=plain, 1=term, 2=holiday, 3=exam, 4=event, 5=ptm
  const monthData = months.map((m, mi) => {
    return Array.from({ length: 30 }, (_, d) => {
      if (mi === 5 && d > 10 && d < 30) return 2; // June summer break
      if (mi === 11 && d > 15 && d < 28) return 2; // Dec winter break
      if (mi === 1 && d === 14) return 4; // event
      if (mi === 4 && d > 25) return 3;   // exam
      if (mi === 8 && d > 10 && d < 16) return 3;
      if (mi === 0 && d === 5) return 5; // PTM
      if (mi === 6 && d === 12) return 5;
      return 1; // term in session by default
    });
  });
  const colors = ['var(--n100)','var(--brand-lt)','var(--n200)','var(--d-bg)','var(--i-bg)','var(--w-bg)'];

  return (
    <>
      <FilterBar
        filters={['AY 2026–27', 'All schools']}
        stats="2 terms · 224 instructional days · 8 holidays · 4 PTMs"
        right={<>
          <Btn kind="secondary" icon="download">export ical</Btn>
          <Btn kind="primary" icon="plus">add event</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: 12 }}>
        <Card title="Academic year · 12-month grid" subtitle="click any date to add or edit · drag to extend">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {months.map((m, mi) => (
              <div key={m} style={{ background: 'var(--n50)', border: '1px solid var(--n200)', borderRadius: 2, padding: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--n900)', letterSpacing: '0.04em' }}>{m}</span>
                  <span style={{ fontSize: 9, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{mi < 9 ? '2026' : '2027'}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 2 }}>
                  {monthData[mi].map((v, d) => (
                    <div key={d} style={{
                      aspectRatio: '1', background: colors[v], borderRadius: 2,
                      fontSize: 8, color: v >= 2 ? (v === 2 ? 'var(--n500)' : `var(--${['','','','d','i','w'][v]}-tx)`) : 'var(--n700)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--f-mono)', fontWeight: v >= 3 ? 700 : 500,
                    }}>{d + 1}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 16, fontSize: 11, color: 'var(--n500)', flexWrap: 'wrap' }}>
            {[
              { c: 'var(--brand-lt)', l: 'term in session' },
              { c: 'var(--n200)',     l: 'holiday' },
              { c: 'var(--d-bg)',     l: 'exam' },
              { c: 'var(--i-bg)',     l: 'event' },
              { c: 'var(--w-bg)',     l: 'PTM' },
            ].map((g, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 12, height: 12, background: g.c, borderRadius: 2, border: '1px solid var(--n200)' }}/>
                {g.l}
              </span>
            ))}
          </div>
        </Card>

        <Card title="Terms" subtitle="editable date ranges">
          {[
            { n: 'Term 1', from: '01 Apr 2026', to: '20 Sep 2026', days: 124, c: 'var(--brand)' },
            { n: 'Term 2', from: '01 Oct 2026', to: '31 Mar 2027', days: 100, c: '#7B9D74' },
          ].map((t, i) => (
            <div key={i} style={{ padding: 12, background: 'var(--n50)', borderRadius: 2, marginBottom: 8, borderLeft: `3px solid ${t.c}` }}>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 500 }}>{t.n}</div>
              <div style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 4 }}>{t.from} → {t.to}</div>
              <div style={{ fontSize: 11, color: 'var(--n700)', marginTop: 4 }}>{t.days} instructional days</div>
            </div>
          ))}

          <div className="eyebrow" style={{ marginTop: 14, marginBottom: 6 }}>UPCOMING EVENTS</div>
          {[
            { d: '28 May', t: 'Maths Unit Test · IX' },
            { d: '30 May', t: 'PTM · Class X' },
            { d: '02 Jun', t: 'Holiday · Eid-ul-Fitr' },
            { d: '12 Jul', t: 'PTM · all grades' },
          ].map((e, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 3 ? '1px dashed var(--n100)' : 'none', fontSize: 12 }}>
              <span style={{ fontFamily: 'var(--f-mono)', color: 'var(--n500)' }}>{e.d}</span>
              <span style={{ color: 'var(--n900)' }}>{e.t}</span>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E16 — Pacing Plan (Gantt)
// -----------------------------------------------------------------
const ScreenE16Pacing = () => {
  const weeks = Array.from({ length: 16 }, (_, i) => `W${i + 1}`);
  // For Grade IX Physics: topic blocks across weeks
  const subjects = [
    { s: 'Physics · IX-B', t: 'Ms. Iyer', rows: [
      { from: 0,  to: 2,  l: 'Ch.1 Motion',         on: 'track' },
      { from: 2,  to: 4,  l: 'Ch.2 Force',          on: 'track' },
      { from: 4,  to: 5,  l: 'Ch.3 Gravitation',    on: 'track' },
      { from: 5,  to: 7,  l: 'Ch.4 Refraction',     on: 'behind', lag: 2 },
      { from: 7,  to: 9,  l: 'Ch.5 Lenses',         on: 'planned' },
      { from: 9,  to: 11, l: 'Ch.6 Sound',          on: 'planned' },
      { from: 11, to: 13, l: 'Revision · term 1',   on: 'planned' },
    ]},
    { s: 'Mathematics · IX-B', t: 'Mr. Rao', rows: [
      { from: 0,  to: 2,  l: 'Number systems',      on: 'track' },
      { from: 2,  to: 4,  l: 'Polynomials',         on: 'track' },
      { from: 4,  to: 6,  l: 'Coordinate geometry', on: 'track' },
      { from: 6,  to: 9,  l: 'Linear equations',    on: 'ahead' },
      { from: 9,  to: 11, l: 'Quadratic equations', on: 'planned' },
      { from: 11, to: 14, l: 'Triangles & quadrilaterals', on: 'planned' },
    ]},
    { s: 'English · IX-B', t: 'Mrs. D\u2019Souza', rows: [
      { from: 0,  to: 3,  l: 'Beehive · prose 1–4', on: 'track' },
      { from: 3,  to: 6,  l: 'Beehive · poetry',    on: 'behind', lag: 1 },
      { from: 6,  to: 8,  l: 'Moments · stories',   on: 'planned' },
      { from: 8,  to: 12, l: 'Grammar & writing',   on: 'planned' },
    ]},
  ];
  const toneFor = (on) => on === 'track' ? 'var(--brand)' : on === 'ahead' ? '#7B9D74' : on === 'behind' ? 'var(--w-ic)' : 'var(--n300)';

  return (
    <>
      <FilterBar
        filters={['Grade IX-B', 'Term 1 · 16 weeks', 'All subjects']}
        stats="Week 5 of 16 · 1 subject behind plan"
        right={<>
          <Btn kind="secondary" icon="refresh">re-distribute from calendar</Btn>
          <Btn kind="primary">save pacing</Btn>
        </>}
      />

      <Card title="Pacing plan · Gantt" subtitle="drag blocks to redistribute · downstream topics auto-shift" pad={0}>
        <div style={{ display: 'grid', gridTemplateColumns: `200px repeat(${weeks.length}, 1fr) 60px`, alignItems: 'center' }}>
          <div style={{ padding: '10px 14px', background: 'var(--n50)', borderRight: '1px solid var(--n200)', borderBottom: '1px solid var(--n200)', fontSize: 10, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.1em' }}>SUBJECT</div>
          {weeks.map((w, i) => (
            <div key={w} style={{ padding: '10px 4px', background: 'var(--n50)', borderRight: '1px solid var(--n100)', borderBottom: '1px solid var(--n200)', textAlign: 'center', fontSize: 10, color: i === 4 ? 'var(--brand-tx)' : 'var(--n500)', fontFamily: 'var(--f-mono)', fontWeight: i === 4 ? 700 : 500 }}>
              {w}{i === 4 ? ' ●' : ''}
            </div>
          ))}
          <div style={{ padding: '10px 4px', background: 'var(--n50)', borderBottom: '1px solid var(--n200)', textAlign: 'center', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>STATUS</div>

          {subjects.map((sub, si) => (
            <React.Fragment key={si}>
              <div style={{ padding: '14px', borderRight: '1px solid var(--n200)', borderBottom: '1px solid var(--n100)' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{sub.s}</div>
                <div style={{ fontSize: 10, color: 'var(--n500)' }}>{sub.t}</div>
              </div>
              <div style={{ gridColumn: `2 / span ${weeks.length}`, padding: '8px 0', borderBottom: '1px solid var(--n100)', position: 'relative', minHeight: 60 }}>
                {/* "Today" line at end of week 5 */}
                <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${(5 / weeks.length) * 100}%`, width: 1, background: 'var(--brand)', zIndex: 2 }}/>
                <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${weeks.length}, 1fr)`, gap: 0 }}>
                  {Array.from({ length: weeks.length }).map((_, wi) => (
                    <div key={wi} style={{ borderRight: '1px solid var(--n100)', minHeight: 44 }}/>
                  ))}
                  {sub.rows.map((b, bi) => (
                    <div key={bi} style={{
                      position: 'absolute', top: 4, height: 28,
                      left: `${(b.from / weeks.length) * 100}%`, width: `${((b.to - b.from) / weeks.length) * 100}%`,
                      background: toneFor(b.on),
                      borderRadius: 2, padding: '0 8px',
                      display: 'flex', alignItems: 'center', gap: 6,
                      color: b.on === 'planned' ? 'var(--n700)' : 'var(--n0)',
                      fontSize: 11, fontWeight: 600, overflow: 'hidden', whiteSpace: 'nowrap',
                      backgroundImage: b.on === 'behind' ? 'repeating-linear-gradient(45deg, rgba(0,0,0,0.08), rgba(0,0,0,0.08) 4px, transparent 4px, transparent 8px)' : 'none',
                      cursor: 'grab', border: b.on === 'planned' ? '1px dashed var(--n400)' : '1px solid rgba(0,0,0,0.1)',
                    }} title={b.l}>
                      {b.l}
                      {b.lag && <span style={{ marginLeft: 'auto', fontFamily: 'var(--f-mono)', fontSize: 9, background: 'rgba(255,255,255,0.2)', padding: '0 4px', borderRadius: 2 }}>−{b.lag}w</span>}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ padding: '14px 8px', borderBottom: '1px solid var(--n100)', textAlign: 'center' }}>
                {sub.rows.some(r => r.on === 'behind')
                  ? <Status kind="absent" label="lag"/>
                  : sub.rows.some(r => r.on === 'ahead')
                  ? <Status kind="approved" label="ahead"/>
                  : <Status kind="approved" label="on track"/>}
              </div>
            </React.Fragment>
          ))}
        </div>
      </Card>

      <div className="alert alert-w" style={{ marginTop: 12, padding: '12px 14px', alignItems: 'center' }}>
        <Icon name="alert-triangle" size={16} stroke={2} style={{ color: 'var(--w-ic)', flexShrink: 0 }}/>
        <div style={{ flex: 1, fontSize: 13 }}>
          <strong>Physics · IX-B is 2 weeks behind plan.</strong> Refraction lab observation ran short on Tue. Auto-suggestion: borrow 1 period from "Sound" or add an extra period this week.
        </div>
        <Btn kind="secondary">re-plan</Btn>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E17 — Lesson Plan Review (HoD)
// -----------------------------------------------------------------
const ScreenE17Lessons = () => {
  const rows = [
    { t: 'Ms. Iyer',          c: 'IX-B', s: 'Physics',     wk: 'W5', state: 'review',    sub: '5 of 6 days · 1 pending', age: '2d' },
    { t: 'Mr. Rao',           c: 'IX-B', s: 'Mathematics', wk: 'W5', state: 'approved',  sub: '6 of 6 days',              age: '4d' },
    { t: 'Mrs. D\u2019Souza', c: 'IX-B', s: 'English',     wk: 'W5', state: 'rejected',  sub: 'resources missing',       age: '3d' },
    { t: 'Mr. Kapoor',        c: 'X-A',  s: 'Chemistry',   wk: 'W5', state: 'submitted', sub: '6 of 6 days · awaiting',   age: '1d' },
    { t: 'Ms. Pillai',        c: 'IX-A', s: 'Biology',     wk: 'W5', state: 'approved',  sub: '6 of 6 days',              age: '5d' },
    { t: 'Mr. Verma',         c: 'X-B',  s: 'Social',      wk: 'W5', state: 'pending',   sub: 'not yet submitted',        age: '—' },
    { t: 'Ms. Banerjee',      c: 'IX-C', s: 'Hindi',       wk: 'W5', state: 'approved',  sub: '6 of 6 days',              age: '6d' },
    { t: 'Mr. Khanna',        c: 'all',  s: 'P.E.',        wk: 'W5', state: 'submitted', sub: 'standard plan',            age: '1d' },
  ];
  const stateMap = { review: ['review','i'], submitted: ['submitted','s'], approved: ['approved','s'], rejected: ['rejected','d'], pending: ['not submitted','w'] };

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="SUBMITTED THIS WEEK" big="22" unit="/ 28" delta="79% of expected" deltaKind="s"/>
        <Metric eyebrow="UNDER REVIEW" big="3" unit="" delta="awaiting HoD action" deltaKind="i" icon="clock"/>
        <Metric eyebrow="REJECTED · NEEDS REDO" big="2" unit="" delta="resources missing" deltaKind="d" icon="alert-triangle"/>
        <Metric eyebrow="NOT YET SUBMITTED" big="3" unit="" delta="Verma, Sharma, Reddy" deltaKind="w" icon="hourglass"/>
      </div>

      <Card title="Lesson plans · week 5" subtitle="HoD review queue · click row to view daily breakdown">
        <table className="tbl">
          <thead><tr><th>Teacher</th><th>Class</th><th>Subject</th><th>Week</th><th>Plan status</th><th>Notes</th><th>Aged</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar initials={r.t.split(' ').map(w => w[0].replace(/[^A-Z]/i,'')).filter(Boolean).slice(0,2).join('')} size={24}/>
                    <span style={{ fontWeight: 600 }}>{r.t}</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.c}</td>
                <td>{r.s}</td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.wk}</td>
                <td><Status kind={stateMap[r.state][0]} label={stateMap[r.state][0]}/></td>
                <td style={{ color: 'var(--n500)', fontSize: 11 }}>{r.sub}</td>
                <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{r.age}</td>
                <td style={{ textAlign: 'right' }}>
                  {(r.state === 'submitted' || r.state === 'review') && (
                    <div style={{ display: 'inline-flex', gap: 4 }}>
                      <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>approve</Btn>
                      <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>comment</Btn>
                    </div>
                  )}
                  {r.state === 'rejected' && <Btn kind="secondary" style={{ padding: '3px 8px', fontSize: 11 }}>re-open</Btn>}
                  {r.state === 'pending'  && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>nudge</Btn>}
                  {r.state === 'approved' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>view</Btn>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Aggregate · submission rate" subtitle="last 8 weeks across all teachers" style={{ marginTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 100 }}>
          {[68, 72, 81, 85, 79, 88, 82, 79].map((v, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)' }}>{v}%</span>
              <div style={{ width: '100%', height: `${(v / 100) * 80}px`, background: v >= 80 ? 'var(--brand)' : 'var(--w-ic)', borderRadius: '2px 2px 0 0' }}/>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)' }}>W{i + 1}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
};

// -----------------------------------------------------------------
// E18 — Syllabus Health Heatmap
// -----------------------------------------------------------------
const ScreenE18Health = () => {
  const subjects = ['Mathematics','Physics','Chemistry','Biology','English','Hindi','Social','Comp. Sci.','Sanskrit'];
  const classes = ['VI-A','VI-B','VII-A','VII-B','VIII-A','IX-A','IX-B','X-A','X-B','XI-S','XI-C'];
  // Generate a deterministic % per cell
  const cellValue = (si, ci) => {
    const seed = (si * 17 + ci * 13 + 73) % 100;
    return 65 + seed % 35;
  };
  const cellColor = (v) => {
    if (v >= 90) return { bg: 'var(--brand)',   fg: 'var(--n0)' };
    if (v >= 80) return { bg: '#7B9D74',        fg: 'var(--n0)' };
    if (v >= 70) return { bg: 'var(--w-bd)',    fg: 'var(--w-tx)' };
    if (v >= 60) return { bg: 'var(--w-ic)',    fg: 'var(--n0)' };
    return                { bg: 'var(--d-ic)',  fg: 'var(--n0)' };
  };

  return (
    <>
      <FilterBar
        filters={['Term 1 · Week 5', 'All subjects', 'All grades', 'CBSE compliance']}
        stats="rows = subjects · cols = classes · cell = % syllabus covered"
        right={<>
          <Btn kind="secondary" icon="download">CBSE coverage report</Btn>
          <Btn kind="secondary" icon="alert-triangle">flag below 70%</Btn>
        </>}
      />

      <Card title="Completion heatmap" subtitle="benchmark · 75% by week 5">
        <div style={{ display: 'grid', gridTemplateColumns: `140px repeat(${classes.length}, 1fr)`, gap: 3 }}>
          <div></div>
          {classes.map(c => (
            <div key={c} style={{ textAlign: 'center', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', fontWeight: 600, padding: '0 0 6px' }}>{c}</div>
          ))}
          {subjects.map((s, si) => (
            <React.Fragment key={s}>
              <div style={{ fontSize: 11, color: 'var(--n700)', fontWeight: 600, textAlign: 'right', padding: '6px 8px 0 0' }}>{s}</div>
              {classes.map((c, ci) => {
                const v = cellValue(si, ci);
                const k = cellColor(v);
                return (
                  <div key={ci} style={{ height: 32, background: k.bg, color: k.fg, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>{v}</div>
                );
              })}
            </React.Fragment>
          ))}
        </div>

        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, color: 'var(--n500)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            {[
              { c: 'var(--d-ic)',  l: '<60' },
              { c: 'var(--w-ic)',  l: '60–69' },
              { c: 'var(--w-bd)',  l: '70–79' },
              { c: '#7B9D74',      l: '80–89' },
              { c: 'var(--brand)', l: '90+' },
            ].map((g, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginRight: 8 }}>
                <span style={{ width: 16, height: 10, background: g.c, borderRadius: 1 }}/>
                <span style={{ fontFamily: 'var(--f-mono)' }}>{g.l}</span>
              </span>
            ))}
          </span>
          <span style={{ fontFamily: 'var(--f-mono)' }}>11 cells below threshold</span>
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
        <Card title="Lag intervention queue" subtitle="cells below 70% · acting now prevents end-of-term scramble">
          {[
            { s: 'Comp. Sci. × XI-Sci',  v: 58, days: 18 },
            { s: 'Social × X-B',          v: 62, days: 14 },
            { s: 'Physics × IX-B',        v: 64, days: 11 },
            { s: 'Hindi × VII-B',         v: 67, days: 9 },
            { s: 'Mathematics × VI-A',    v: 68, days: 8 },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 4 ? '1px dashed var(--n100)' : 'none' }}>
              <span style={{ fontSize: 12, fontWeight: 600, flex: 1 }}>{r.s}</span>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--d-tx)', fontWeight: 600 }}>{r.v}% · {r.days}d behind</span>
              <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>activate speed mode</Btn>
            </div>
          ))}
        </Card>

        <Card title="Intervention playbook" subtitle="bulk actions available">
          {[
            { t: 'Flag for extra class',  d: 'creates 1 ad-hoc class per week',     i: 'plus' },
            { t: 'Merge similar topics',  d: 'reduces total period count by 5–15%',  i: 'list' },
            { t: 'Activate speed mode',   d: 'reduces depth · skips optional labs',  i: 'arrow-up-right' },
            { t: 'Notify HoD + Principal',d: 'auto-escalate after 3 weeks lag',       i: 'megaphone' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 3 ? '1px dashed var(--n100)' : 'none' }}>
              <div style={{ width: 28, height: 28, borderRadius: 2, background: 'var(--brand-lt)', color: 'var(--brand-tx)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon name={r.i} size={13} stroke={2}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{r.t}</div>
                <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{r.d}</div>
              </div>
              <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>apply</Btn>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
};

Object.assign(window, { ScreenE13Subjects, ScreenE14Builder, ScreenE15Calendar, ScreenE16Pacing, ScreenE17Lessons, ScreenE18Health });
