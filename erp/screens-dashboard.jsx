// =================================================================
// DASHBOARD MODULE — E1 Principal's Morning Dashboard
// (E2 Cmd+K and E3 Notification Centre live in shell.jsx as overlays)
// =================================================================

const Metric = ({ eyebrow, big, unit, delta, deltaKind, chart, icon, tooltipHint }) => {
  const tx = `var(--${deltaKind || 'n'}-tx)`;
  const ic = `var(--${deltaKind || 'n'}-ic)`;
  return (
    <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2, padding: '14px 14px 12px', position: 'relative' }}>
      <div style={{ fontSize: 9, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.12em' }}>{eyebrow}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 8 }}>
        <span style={{ fontFamily: 'var(--f-display)', fontSize: 34, fontWeight: 400, color: 'var(--n900)', letterSpacing: '-0.02em', lineHeight: 1 }}>{big}</span>
        {unit && <span style={{ fontSize: 14, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{unit}</span>}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 10, gap: 8 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 10, color: tx, fontWeight: 600 }}>
          {icon && <Icon name={icon} size={11} stroke={2} style={{ color: ic }}/>}
          {delta}
        </span>
        {chart}
      </div>
      {tooltipHint && (
        <div style={{ position: 'absolute', top: 6, right: 6, fontSize: 9, color: 'var(--n400)', fontFamily: 'var(--f-mono)' }} title={tooltipHint}>hover ⓘ</div>
      )}
    </div>
  );
};

const ScreenE1Dashboard = ({ go }) => (
  <>
    {/* Five headline tiles */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 14 }}>
      <Metric eyebrow="TODAY'S ATTENDANCE" big="93.7" unit="%" delta="+1.2 vs 7-day avg" deltaKind="s"
        chart={<Spark data={[91,94,93,95,96,93,94,96,95,93,96,97,95,94]} w={140} h={28} color="var(--brand)"/>}/>
      <Metric eyebrow="UNCOVERED PERIODS" big="2" unit="today" delta="needs assignment" deltaKind="d" icon="alert-triangle" tooltipHint="XI-Com P2 · IX-A P4"/>
      <Metric eyebrow="MARKS PENDING" big="14" unit="subj." delta="of 96 · 6 teachers" deltaKind="w" icon="clock" tooltipHint="Hover names: Rao, D'Souza, …"/>
      <Metric eyebrow="FEES YESTERDAY" big="₹4.2" unit="L" delta="68% of daily target" deltaKind="w"
        chart={<MiniBars data={[2.1,2.8,3.4,4.1,3.8,3.5,2.9,4.7,5.1,3.8,4.0,4.2]} w={140} h={28}/>}/>
      <Metric eyebrow="ESCALATIONS" big="3" unit="" delta="2 attendance · 1 fees" deltaKind="d" icon="flag"/>
    </div>

    {/* 2x2 widgets — rows size to content so cards never clip */}
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 12 }}>
      <Card title="Attendance heatmap by grade" subtitle="period-wise · all classes · today">
        <AttHeatmap/>
      </Card>
      <Card title="Syllabus completion" subtitle="this term · % covered by subject"
        action={<span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }} onClick={() => go('syllabus','health')}>health dashboard →</span>}>
        <SyllabusBars/>
      </Card>
      <Card title="Admission pipeline" subtitle="124 active · AY 26-27"
        action={<span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }} onClick={() => go('admissions','pipeline')}>view kanban →</span>}>
        <PipelineMini/>
      </Card>
      <Card title="Next 7 days" subtitle="exams · PTMs · holidays"
        action={<span style={{ fontSize: 11, color: 'var(--brand-tx)', fontWeight: 600, cursor: 'pointer' }} onClick={() => go('syllabus','calendar')}>calendar →</span>}>
        <UpcomingList/>
      </Card>
    </div>
  </>
);

const AttHeatmap = () => {
  const grades = ['VI', 'VII', 'VIII', 'IX', 'X', 'XI-Sci', 'XI-Com', 'XI-Hum'];
  const cells = grades.map((g, gi) => Array.from({ length: 6 }, (_, p) => {
    const seed = (gi * 7 + p * 3) % 30;
    return 100 - seed - (p === 5 ? 5 : 0);
  }));
  const cellColor = (v) => {
    if (v >= 95) return 'var(--brand)';
    if (v >= 90) return '#7B9D74';
    if (v >= 85) return '#B5C9B0';
    if (v >= 80) return 'var(--w-bd)';
    if (v >= 75) return 'var(--w-ic)';
    return 'var(--d-ic)';
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(6, 1fr)', gap: 4, fontSize: 9, color: 'var(--n500)', fontWeight: 600, letterSpacing: '0.08em', fontFamily: 'var(--f-mono)' }}>
        <span></span>
        {['P1','P2','P3','P4','P5','P6'].map(p => <span key={p} style={{ textAlign: 'center' }}>{p}</span>)}
      </div>
      {grades.map((g, gi) => (
        <div key={g} style={{ display: 'grid', gridTemplateColumns: '60px repeat(6, 1fr)', gap: 4, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: 'var(--n700)', fontWeight: 600 }}>{g}</span>
          {cells[gi].map((v, ci) => (
            <div key={ci} style={{
              height: 24, background: cellColor(v),
              borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--f-mono)', fontSize: 10, fontWeight: 600,
              color: v >= 85 ? 'var(--n0)' : 'var(--n900)',
            }}>{v}</div>
          ))}
        </div>
      ))}
      <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10, color: 'var(--n500)' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ display: 'inline-flex', gap: 2 }}>
            {['var(--d-ic)','var(--w-ic)','var(--w-bd)','#B5C9B0','#7B9D74','var(--brand)'].map((c,i) => (
              <span key={i} style={{ width: 12, height: 8, background: c, borderRadius: 1 }}/>
            ))}
          </span>
          70% → 100%
        </span>
        <span style={{ fontFamily: 'var(--f-mono)' }}>2 cells below threshold</span>
      </div>
    </div>
  );
};

const SyllabusBars = () => {
  const subjects = [
    { s: 'Mathematics', v: 78, target: 75 },
    { s: 'Science',     v: 72, target: 75 },
    { s: 'English',     v: 81, target: 75 },
    { s: 'Hindi',       v: 74, target: 75 },
    { s: 'Social',      v: 68, target: 75 },
    { s: 'Sanskrit',    v: 82, target: 75 },
    { s: 'Comp. Sci.',  v: 65, target: 75 },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
      {subjects.map(s => {
        const ahead = s.v >= s.target;
        return (
          <div key={s.s}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
              <span style={{ color: 'var(--n700)', fontWeight: 500 }}>{s.s}</span>
              <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 600, color: ahead ? 'var(--s-tx)' : 'var(--w-tx)' }}>{s.v}%</span>
            </div>
            <div style={{ position: 'relative', height: 5, background: 'var(--n100)', borderRadius: 2 }}>
              <div style={{ position: 'absolute', left: `${s.target}%`, top: -2, bottom: -2, width: 1, background: 'var(--n500)' }}/>
              <div style={{ height: '100%', width: `${s.v}%`, background: ahead ? 'var(--brand)' : 'var(--w-ic)', borderRadius: 2 }}/>
            </div>
          </div>
        );
      })}
      <div style={{ fontSize: 10, color: 'var(--n500)', marginTop: 4, fontFamily: 'var(--f-mono)', display: 'inline-flex', gap: 4, alignItems: 'center' }}>
        <span style={{ width: 1, height: 8, background: 'var(--n500)' }}/> target · 75% by week 5
      </div>
    </div>
  );
};

const PipelineMini = () => {
  const stages = [
    { l: 'Applied',     n: 32 },
    { l: 'Review',      n: 24, hot: true },
    { l: 'Shortlist',   n: 18 },
    { l: 'Test',        n: 14 },
    { l: 'Offer',       n: 22 },
    { l: 'Confirmed',   n: 14 },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
      {stages.map(s => (
        <div key={s.l} style={{ background: 'var(--n50)', border: `1px solid ${s.hot ? 'var(--w-bd)' : 'var(--n200)'}`, borderRadius: 2, padding: '10px 8px' }}>
          <div style={{ fontSize: 9, color: 'var(--n500)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{s.l}</div>
          <div style={{ fontFamily: 'var(--f-mono)', fontSize: 18, fontWeight: 600, color: s.hot ? 'var(--w-tx)' : 'var(--n900)', marginTop: 4 }}>{s.n}</div>
        </div>
      ))}
    </div>
  );
};

const UpcomingList = () => {
  const items = [
    { d: '28', m: 'MAY', l: 'Maths unit test · IX-B',   sub: 'P3 · room 204',        k: 'i' },
    { d: '30', m: 'MAY', l: 'PTM · Class X',            sub: 'sat · 9am–12pm',       k: 'brand' },
    { d: '02', m: 'JUN', l: 'Holiday · Eid-ul-Fitr',    sub: 'school closed',        k: 'n' },
    { d: '03', m: 'JUN', l: 'Marks deadline · X term-1',sub: '14 subjects pending',  k: 'd' },
    { d: '05', m: 'JUN', l: 'Annual day rehearsal',     sub: 'P4–P6 · auditorium',   k: 'n' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((it, i) => {
        const c = { i: ['var(--i-bg)','var(--i-tx)'], brand: ['var(--brand-lt)','var(--brand-tx)'], d: ['var(--d-bg)','var(--d-tx)'], n: ['var(--n100)','var(--n700)'] }[it.k];
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0', borderBottom: i < items.length - 1 ? '1px dashed var(--n100)' : 'none' }}>
            <div style={{ width: 38, textAlign: 'center', background: c[0], padding: '4px 0', borderRadius: 2 }}>
              <div style={{ fontFamily: 'var(--f-mono)', fontSize: 13, fontWeight: 600, color: c[1], lineHeight: 1 }}>{it.d}</div>
              <div style={{ fontSize: 8, fontWeight: 700, color: c[1], opacity: 0.7, letterSpacing: '0.08em', marginTop: 2 }}>{it.m}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{it.l}</div>
              <div style={{ fontSize: 10, color: 'var(--n500)' }}>{it.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

Object.assign(window, { ScreenE1Dashboard });
