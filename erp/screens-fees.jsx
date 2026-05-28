// =================================================================
// FEES MODULE — E31 Structure · E32 Invoices · E33 Financial reports
// =================================================================

// -----------------------------------------------------------------
// E31 — Fee Structure Setup
// -----------------------------------------------------------------
const ScreenE31FeeStructure = () => (
  <>
    <FilterBar
      filters={['AY 2026–27', 'All grades']}
      stats="7 grades × 5 components · 4 concession rules · ₹ 3.18 Cr expected"
      right={<>
        <Btn kind="secondary" icon="download">export</Btn>
        <Btn kind="primary" icon="plus">add component</Btn>
      </>}
    />

    <Card title="Grade-wise fee structure · AY 2026–27" subtitle="all amounts in INR per year · inline edit">
      <table className="tbl">
        <thead><tr>
          <th>Grade</th><th style={{ textAlign: 'right' }}>Tuition</th>
          <th style={{ textAlign: 'right' }}>Transport</th><th style={{ textAlign: 'right' }}>Lab</th>
          <th style={{ textAlign: 'right' }}>Activities</th><th style={{ textAlign: 'right' }}>Library</th>
          <th style={{ textAlign: 'right' }}>Annual</th><th>Frequency</th>
        </tr></thead>
        <tbody>
          {[
            { g: 'VI',     t: 42000, tr: 9600, la: 1800, ac: 2400, li: 600,  freq: 'quarterly' },
            { g: 'VII',    t: 44000, tr: 9600, la: 1800, ac: 2400, li: 600,  freq: 'quarterly' },
            { g: 'VIII',   t: 46000, tr: 9600, la: 2400, ac: 2400, li: 600,  freq: 'quarterly' },
            { g: 'IX',     t: 52000, tr: 9600, la: 3600, ac: 3000, li: 800,  freq: 'quarterly' },
            { g: 'X',      t: 56000, tr: 9600, la: 3600, ac: 3000, li: 800,  freq: 'quarterly' },
            { g: 'XI Sci', t: 68000, tr: 9600, la: 4800, ac: 3000, li: 800,  freq: 'quarterly' },
            { g: 'XII Sci',t: 72000, tr: 9600, la: 4800, ac: 3000, li: 800,  freq: 'quarterly' },
          ].map((r, i) => {
            const total = r.t + r.tr + r.la + r.ac + r.li;
            return (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{r.g}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.t.toLocaleString('en-IN')}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.tr.toLocaleString('en-IN')}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.la.toLocaleString('en-IN')}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.ac.toLocaleString('en-IN')}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.li.toLocaleString('en-IN')}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--n900)' }}>₹ {total.toLocaleString('en-IN')}</td>
                <td><Chip kind="n">{r.freq}</Chip></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
      <Card title="Concessions & scholarships" subtitle="auto-applied at invoice generation">
        <table className="tbl">
          <thead><tr><th>Name</th><th>Criteria</th><th style={{ textAlign: 'right' }}>Discount</th><th>Applies to</th><th>Students</th></tr></thead>
          <tbody>
            {[
              { n: 'Sibling discount',     c: '2nd child onwards',                       d: '10%', a: 'Tuition only', s: '14' },
              { n: 'Staff ward',           c: 'parent is school staff',                  d: '50%', a: 'Tuition + Lab', s: '6' },
              { n: 'Merit scholarship',    c: 'A1 in previous final exam',               d: '25%', a: 'Tuition only', s: '8' },
              { n: 'EWS quota',            c: 'income < 2.5 L · govt criteria',           d: '100%',a: 'All',           s: '12' },
            ].map((r, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{r.n}</td>
                <td style={{ color: 'var(--n600)', fontSize: 11 }}>{r.c}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--s-tx)' }}>{r.d}</td>
                <td style={{ color: 'var(--n500)', fontSize: 11 }}>{r.a}</td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card title="Late fee configuration" subtitle="penalties applied after grace period">
        {[
          ['Grace period',           '5 days',           'no penalty during this window'],
          ['Slab 1 · day 6–15',      '₹ 50 / day',       'flat penalty'],
          ['Slab 2 · day 16–30',     '₹ 100 / day',      'flat penalty'],
          ['Slab 3 · 30+ days',      '2% of dues',       'monthly compounding'],
          ['Maximum penalty',        '10% of dues',      'capped'],
          ['Reminder cadence',       '3 / 7 / 14 / 21d', 'auto-sent to parents'],
        ].map(([k, v, sub], i) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '140px 1fr 1fr', gap: 12, padding: '8px 0', borderBottom: i < 5 ? '1px dashed var(--n100)' : 'none', fontSize: 12, alignItems: 'center' }}>
            <span style={{ color: 'var(--n500)' }}>{k}</span>
            <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--n900)' }}>{v}</span>
            <span style={{ color: 'var(--n500)', fontSize: 11 }}>{sub}</span>
          </div>
        ))}
      </Card>
    </div>
  </>
);

// -----------------------------------------------------------------
// E32 — Invoice & Payment Tracking
// -----------------------------------------------------------------
const ScreenE32Invoices = () => {
  const ledger = [
    { id: 'INV-26-1042', n: 'Aanya Sharma',    c: 'IX-B',   issued: '01 Apr', due: '15 Apr', amount: 24000, paid: 24000, method: 'UPI · 12 Apr',     state: 'paid' },
    { id: 'INV-26-1043', n: 'Aarush Mehta',    c: 'IX-B',   issued: '01 Apr', due: '15 Apr', amount: 24000, paid: 24000, method: 'Net banking · 14 Apr',state: 'paid' },
    { id: 'INV-26-1085', n: 'Aryan Kapoor',    c: 'X-A',    issued: '01 Apr', due: '15 Apr', amount: 25600, paid: 0,     method: '—',                   state: 'overdue', age: 43 },
    { id: 'INV-26-1086', n: 'Diya Nair',       c: 'IX-B',   issued: '01 Apr', due: '15 Apr', amount: 24000, paid: 12000, method: 'Cash · partial',      state: 'partial' },
    { id: 'INV-26-1110', n: 'Aditi Bhatt',     c: 'X-B',    issued: '01 Apr', due: '15 Apr', amount: 25600, paid: 0,     method: '—',                   state: 'overdue', age: 43 },
    { id: 'INV-26-1128', n: 'Vivaan Sethi',    c: 'XI-Hum', issued: '01 Apr', due: '15 Apr', amount: 28800, paid: 0,     method: '—',                   state: 'overdue', age: 43 },
    { id: 'INV-26-1144', n: 'Pari Iyer',       c: 'IX-A',   issued: '01 May', due: '15 May', amount: 24000, paid: 24000, method: 'Card · 10 May',       state: 'paid' },
    { id: 'INV-26-1145', n: 'Devansh Kapoor',  c: 'VI-A',   issued: '01 May', due: '15 May', amount: 14400, paid: 0,     method: '—',                   state: 'awaiting', age: 13 },
  ];
  const stateMap = {
    paid:     ['paid',     's'],
    partial:  ['partial',  'w'],
    overdue:  ['overdue',  'd'],
    awaiting: ['awaiting', 'i'],
  };
  const [tab, setTab] = React.useState('all');
  const filtered = ledger.filter(r => tab === 'all' || r.state === tab);

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="COLLECTED · APR" big="₹ 28.4" unit="L" delta="92% of target" deltaKind="s"
          chart={<MiniBars data={[1.2,2.8,4.2,5.1,4.8,3.9,3.2,3.2]} w={140} h={28}/>}/>
        <Metric eyebrow="OUTSTANDING" big="₹ 8.6" unit="L" delta="47 students · 12 over 60d" deltaKind="d" icon="alert-triangle"/>
        <Metric eyebrow="DEFAULTERS" big="47" unit="" delta="of 681 · 6.9% rate" deltaKind="w" icon="clock"/>
        <Metric eyebrow="REMINDERS SENT" big="98" unit="" delta="32 read · last 7 days" deltaKind="i" icon="send"/>
      </div>

      <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2 }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--n200)', padding: '0 14px' }}>
          {[
            { k: 'all',      l: `All (${ledger.length})` },
            { k: 'overdue',  l: 'Overdue (3)' },
            { k: 'partial',  l: 'Partial (1)' },
            { k: 'awaiting', l: 'Awaiting (1)' },
            { k: 'paid',     l: 'Paid (3)' },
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
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--n500)' }}>
            <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }} icon="plus">bulk invoice</Btn>
            <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }} icon="send">remind defaulters</Btn>
          </div>
        </div>
        <table className="tbl">
          <thead><tr>
            <th>Invoice</th><th>Student</th><th>Class</th><th>Issued</th><th>Due</th>
            <th style={{ textAlign: 'right' }}>Amount</th><th style={{ textAlign: 'right' }}>Paid</th>
            <th>Method</th><th>Status</th><th style={{ textAlign: 'right' }}>Actions</th>
          </tr></thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i} style={{ background: r.state === 'overdue' ? 'var(--d-bg)' : 'transparent' }}>
                <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{r.id}</td>
                <td style={{ fontWeight: 600 }}>{r.n}</td>
                <td><Chip kind="n">{r.c}</Chip></td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.issued}</td>
                <td style={{ fontFamily: 'var(--f-mono)', color: r.state === 'overdue' ? 'var(--d-tx)' : 'var(--n700)' }}>
                  {r.due}{r.age && <span style={{ marginLeft: 4, fontSize: 10, color: 'var(--d-tx)', fontWeight: 700 }}>· {r.age}d</span>}
                </td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>₹ {r.amount.toLocaleString('en-IN')}</td>
                <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', color: r.paid === r.amount ? 'var(--s-tx)' : 'var(--n900)' }}>₹ {r.paid.toLocaleString('en-IN')}</td>
                <td style={{ color: 'var(--n500)', fontSize: 11 }}>{r.method}</td>
                <td><Status kind={stateMap[r.state][0]} label={stateMap[r.state][0]}/></td>
                <td style={{ textAlign: 'right' }}>
                  {r.state === 'overdue' && <div style={{ display: 'inline-flex', gap: 4 }}><Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>collect</Btn><Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }} icon="send">remind</Btn></div>}
                  {r.state === 'partial' && <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>collect ₹12k</Btn>}
                  {r.state === 'paid' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }} icon="download">receipt</Btn>}
                  {r.state === 'awaiting' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }} icon="send">remind</Btn>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E33 — Financial Reports
// -----------------------------------------------------------------
const ScreenE33FinancialReports = () => {
  return (
    <>
      <FilterBar
        filters={['Term 1 · Apr–Sep 26', 'All grades', 'All components']}
        stats="₹ 1.42 Cr collected of ₹ 1.59 Cr target · 89.3%"
        right={<>
          <Btn kind="secondary" icon="download">Excel · audit pack</Btn>
          <Btn kind="primary" icon="download">PDF report</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="COLLECTED THIS MONTH" big="₹ 28.4" unit="L" delta="92% of target" deltaKind="s"
          chart={<Spark data={[24,26,27,28,29,30,31,32,33,30,29,28]} w={140} h={28} color="var(--brand)"/>}/>
        <Metric eyebrow="QTR TO DATE" big="₹ 84.2" unit="L" delta="88% of qtr target" deltaKind="s"/>
        <Metric eyebrow="OUTSTANDING" big="₹ 16.8" unit="L" delta="113 students" deltaKind="w" icon="hourglass"/>
        <Metric eyebrow="WRITE-OFFS YTD" big="₹ 0.6" unit="L" delta="6 cases · audit-flagged" deltaKind="d" icon="alert-triangle"/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Collection vs target · monthly" subtitle="last 12 months">
          <svg viewBox="0 0 600 220" width="100%" height="220">
            <line x1="40" y1="200" x2="600" y2="200" stroke="var(--n300)"/>
            <line x1="40" y1="20" x2="40" y2="200" stroke="var(--n300)"/>
            {[
              ['Jul', 26, 28], ['Aug', 28, 30], ['Sep', 24, 26], ['Oct', 29, 30],
              ['Nov', 30, 32], ['Dec', 28, 28], ['Jan', 32, 32], ['Feb', 34, 34],
              ['Mar', 30, 32], ['Apr', 28.4, 31], ['May', 24, 28], ['Jun', 0, 30],
            ].map(([l, act, tgt], i) => {
              const bw = 560 / 12;
              const max = 35;
              const h = (act / max) * 175;
              const ht = (tgt / max) * 175;
              return (
                <g key={i}>
                  <rect x={40 + i * bw + 6} y={200 - ht} width={bw - 14} height={ht} fill="none" stroke="var(--n400)" strokeDasharray="3 3"/>
                  <rect x={40 + i * bw + 6} y={200 - h} width={bw - 14} height={h} fill={act === 0 ? 'var(--n200)' : act >= tgt - 1 ? 'var(--brand)' : 'var(--w-ic)'}/>
                  <text x={40 + i * bw + bw / 2} y={215} fontSize="9" textAnchor="middle" fill="var(--n500)" fontFamily="var(--f-mono)">{l}</text>
                  {act > 0 && <text x={40 + i * bw + bw / 2} y={200 - h - 4} fontSize="9" textAnchor="middle" fill="var(--n900)" fontWeight="600" fontFamily="var(--f-mono)">{act}</text>}
                </g>
              );
            })}
            <text x="44" y="14" fontSize="9" fill="var(--n500)" fontFamily="var(--f-mono)">₹ Lakhs · solid = actual · dashed = target</text>
          </svg>
        </Card>

        <Card title="Aging analysis · outstanding" subtitle="grouped by days past due">
          {[
            { l: '0–30 days',    v: 580000, c: 6,  k: 'i' },
            { l: '31–60 days',   v: 720000, c: 18, k: 'w' },
            { l: '61–90 days',   v: 240000, c: 12, k: 'w' },
            { l: '90+ days',     v: 140000, c: 11, k: 'd' },
          ].map((r, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ fontWeight: 600 }}>{r.l}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontWeight: 700, color: `var(--${r.k}-tx)` }}>₹ {(r.v / 100000).toFixed(1)} L</span>
              </div>
              <div className="bar-track" style={{ height: 6, marginTop: 4 }}>
                <div className="bar-fill" style={{ width: `${(r.v / 720000) * 100}%`, background: `var(--${r.k}-ic)` }}/>
              </div>
              <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 2 }}>{r.c} students</div>
            </div>
          ))}
        </Card>
      </div>

      <Card title="Fee component breakdown · this term" subtitle="where the money came from" style={{ marginTop: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 24, alignItems: 'center' }}>
          <svg viewBox="0 0 132 132" width="132" height="132">
            {[
              { v: 0.65, c: 'var(--brand)' },
              { v: 0.13, c: '#7B9D74' },
              { v: 0.08, c: 'var(--w-ic)' },
              { v: 0.10, c: 'var(--i-ic)' },
              { v: 0.04, c: 'var(--n400)' },
            ].reduce((acc, seg, i) => {
              const start = acc.total;
              const end = start + seg.v;
              const x1 = 66 + 56 * Math.cos(2 * Math.PI * start - Math.PI / 2);
              const y1 = 66 + 56 * Math.sin(2 * Math.PI * start - Math.PI / 2);
              const x2 = 66 + 56 * Math.cos(2 * Math.PI * end - Math.PI / 2);
              const y2 = 66 + 56 * Math.sin(2 * Math.PI * end - Math.PI / 2);
              const large = seg.v > 0.5 ? 1 : 0;
              acc.paths.push(<path key={i} d={`M66 66 L${x1} ${y1} A56 56 0 ${large} 1 ${x2} ${y2} Z`} fill={seg.c}/>);
              acc.total = end;
              return acc;
            }, { paths: [], total: 0 }).paths}
            <circle cx="66" cy="66" r="28" fill="var(--n0)"/>
            <text x="66" y="68" fontSize="14" textAnchor="middle" fontFamily="var(--f-display)" fontWeight="600">₹1.42</text>
            <text x="66" y="82" fontSize="9" textAnchor="middle" fontFamily="var(--f-mono)" fill="var(--n500)">CRORE</text>
          </svg>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
            {[
              { l: 'Tuition',     v: '₹ 92.3 L', p: '65%', c: 'var(--brand)' },
              { l: 'Transport',   v: '₹ 18.5 L', p: '13%', c: '#7B9D74' },
              { l: 'Lab fees',    v: '₹ 11.4 L', p: '8%',  c: 'var(--w-ic)' },
              { l: 'Activities',  v: '₹ 14.2 L', p: '10%', c: 'var(--i-ic)' },
              { l: 'Late penalty',v: '₹ 5.6 L',  p: '4%',  c: 'var(--n400)' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', background: 'var(--n50)', borderRadius: 2 }}>
                <span style={{ width: 10, height: 10, background: r.c, borderRadius: 2 }}/>
                <span style={{ fontSize: 12, fontWeight: 600, flex: 1 }}>{r.l}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 12, fontWeight: 700 }}>{r.v}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{r.p}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </>
  );
};

Object.assign(window, { ScreenE31FeeStructure, ScreenE32Invoices, ScreenE33FinancialReports });
