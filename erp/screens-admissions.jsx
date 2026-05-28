// =================================================================
// ADMISSIONS MODULE — E4 Pipeline · E5 Review · E6 Scheduler · E7 Merit · E8 Onboarding
// =================================================================

// -----------------------------------------------------------------
// E4 — Pipeline Kanban
// -----------------------------------------------------------------
const ScreenE4Pipeline = () => {
  const [detail, setDetail] = React.useState(null);
  const cols = [
    { k: 'applied',   l: 'Applied',          n: 32, accent: 'var(--n400)' },
    { k: 'review',    l: 'Under review',     n: 24, accent: 'var(--i-ic)',  hot: true },
    { k: 'shortlist', l: 'Shortlisted',      n: 18, accent: 'var(--brand)' },
    { k: 'test',      l: 'Test scheduled',   n: 14, accent: 'var(--brand)' },
    { k: 'result',    l: 'Result pending',   n: 9,  accent: 'var(--w-ic)' },
    { k: 'merit',     l: 'Merit / waitlist', n: 12, accent: 'var(--w-ic)' },
    { k: 'offer',     l: 'Offer issued',     n: 22, accent: 'var(--i-ic)' },
    { k: 'paid',      l: 'Fee paid',         n: 18, accent: 'var(--s-ic)' },
    { k: 'confirm',   l: 'Seat confirmed',   n: 14, accent: 'var(--s-ic)' },
    { k: 'onboard',   l: 'Onboarded',        n: 8,  accent: 'var(--l-ic)' },
  ];
  const sample = {
    applied: [
      { n: 'Arjun Mehta',    g: 'Grade 6',  d: '24 May', p: 'Mr. Mehta',    docs: { v: 2, p: 3, m: 1 } },
      { n: 'Kiara Bose',     g: 'Grade 9',  d: '23 May', p: 'Mrs. Bose',    docs: { v: 4, p: 1, m: 1 } },
      { n: 'Veer Ahuja',     g: 'Grade 6',  d: '23 May', p: 'Mr. Ahuja',    docs: { v: 1, p: 3, m: 2 } },
    ],
    review: [
      { n: 'Riya Saxena',    g: 'Grade 9',  d: '20 May', p: 'Mr. Saxena',   docs: { v: 5, p: 1, m: 0 }, urgent: true },
      { n: 'Yuvraj Singh',   g: 'Grade 6',  d: '20 May', p: 'Col. Singh',   docs: { v: 4, p: 2, m: 0 } },
      { n: 'Anaisha Patel',  g: 'Grade 11', d: '21 May', p: 'Mrs. Patel',   docs: { v: 5, p: 0, m: 1 } },
    ],
    shortlist: [
      { n: 'Devansh Kapoor', g: 'Grade 6',  d: '18 May', p: 'Mrs. Kapoor',  docs: { v: 6, p: 0, m: 0 }, score: 84 },
      { n: 'Pari Iyer',      g: 'Grade 9',  d: '18 May', p: 'Mr. Iyer',     docs: { v: 6, p: 0, m: 0 }, score: 91 },
    ],
    test: [
      { n: 'Ishaan Joshi',   g: 'Grade 6',  d: '15 May', p: 'Mr. Joshi',    docs: { v: 6, p: 0, m: 0 }, slot: 'Sat 31 · 10am' },
      { n: 'Avani Rao',      g: 'Grade 11', d: '15 May', p: 'Mr. Rao',      docs: { v: 6, p: 0, m: 0 }, slot: 'Sat 31 · 11am' },
    ],
    result: [
      { n: 'Krish Nanda',    g: 'Grade 9',  d: '14 May', p: 'Mrs. Nanda',   docs: { v: 6, p: 0, m: 0 }, score: 78 },
    ],
    merit: [
      { n: 'Aisha Khan',     g: 'Grade 6',  d: '12 May', p: 'Mrs. Khan',    docs: { v: 6, p: 0, m: 0 }, rank: 'Merit · #3' },
      { n: 'Rudra Sharma',   g: 'Grade 11', d: '12 May', p: 'Mr. Sharma',   docs: { v: 6, p: 0, m: 0 }, rank: 'Waitlist · #2' },
    ],
    offer: [
      { n: 'Saira Hussain',  g: 'Grade 6',  d: '10 May', p: 'Mr. Hussain',  docs: { v: 6, p: 0, m: 0 }, exp: 'expires 03 Jun' },
      { n: 'Manav Gupta',    g: 'Grade 11', d: '10 May', p: 'Mr. Gupta',    docs: { v: 6, p: 0, m: 0 }, exp: 'expires 05 Jun' },
    ],
    paid: [
      { n: 'Tara Bhalla',    g: 'Grade 6',  d: '06 May', p: 'Mrs. Bhalla',  docs: { v: 6, p: 0, m: 0 }, fee: '₹ 42,000' },
    ],
    confirm: [
      { n: 'Aadhya Verma',   g: 'Grade 6',  d: '02 May', p: 'Mr. Verma',    docs: { v: 6, p: 0, m: 0 }, sid: 'STU-26-0142' },
    ],
    onboard: [
      { n: 'Reyansh Pillai', g: 'Grade 6',  d: '28 Apr', p: 'Mrs. Pillai',  docs: { v: 6, p: 0, m: 0 }, sid: 'STU-26-0118', kit: '4/5' },
    ],
  };

  return (
    <>
      <FilterBar
        filters={['All grades', 'AY 2026–27', 'Last 30 days']}
        stats="124 active · 18 new this week · 12 escalated"
        right={<>
          <Btn kind="secondary" icon="sliders">filters</Btn>
          <Btn kind="secondary">switch to table</Btn>
          <Btn kind="primary" icon="plus">new application</Btn>
        </>}
      />

      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 8 }}>
        {cols.map(col => (
          <div key={col.k} style={{ flex: '0 0 220px', display: 'flex', flexDirection: 'column', minHeight: 0 }}>
            <div style={{ padding: '8px 10px', background: 'var(--n0)', border: '1px solid var(--n200)', borderBottom: 0, borderRadius: '2px 2px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: 1, background: col.accent }}/>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--n900)' }}>{col.l}</span>
              </div>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, color: col.hot ? 'var(--w-tx)' : 'var(--n500)' }}>{col.n}</span>
            </div>
            <div style={{ background: col.hot ? 'var(--w-bg)' : 'var(--n100)', border: '1px solid var(--n200)', borderTop: 0, borderRadius: '0 0 2px 2px', padding: 6, minHeight: 360, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {(sample[col.k] || []).map((c, i) => <KanbanCard key={i} c={c} onClick={() => setDetail({ ...c, col: col.l })}/>)}
              {(sample[col.k] || []).length < col.n && (
                <div style={{ fontSize: 10, color: 'var(--n500)', textAlign: 'center', padding: '4px 0', fontFamily: 'var(--f-mono)' }}>
                  +{col.n - (sample[col.k]?.length || 0)} more
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <SlideOver open={!!detail} onClose={() => setDetail(null)} title={detail?.n} subtitle={detail ? `${detail.g} · applied ${detail.d} · ${detail.col}` : ''}>
        {detail && <AdmissionDetail data={detail}/>}
      </SlideOver>
    </>
  );
};

const KanbanCard = ({ c, onClick }) => (
  <div onClick={onClick} style={{
    background: 'var(--n0)', borderRadius: 2,
    border: c.urgent ? '1px solid var(--d-bd)' : '1px solid var(--n200)',
    padding: '8px 10px', cursor: 'pointer',
    boxShadow: '0 1px 0 rgba(26,21,18,0.04)',
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{c.n}</div>
        <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{c.g} · {c.d}</div>
      </div>
      {c.urgent && <Icon name="alert-triangle" size={12} stroke={2} style={{ color: 'var(--d-ic)' }}/>}
    </div>
    <div style={{ fontSize: 10, color: 'var(--n600)', marginTop: 4 }}>{c.p}</div>
    <div style={{ display: 'flex', gap: 4, marginTop: 8, alignItems: 'center' }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9, color: 'var(--s-ic)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
        <Icon name="circle-check" size={11} stroke={2.4}/> {c.docs.v}
      </div>
      {c.docs.p > 0 && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9, color: 'var(--w-ic)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
          <Icon name="hourglass" size={11} stroke={2.4}/> {c.docs.p}
        </div>
      )}
      {c.docs.m > 0 && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 9, color: 'var(--d-ic)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>
          <Icon name="circle-x" size={11} stroke={2.4}/> {c.docs.m}
        </div>
      )}
      {c.score && <span style={{ marginLeft: 'auto', fontSize: 10, fontFamily: 'var(--f-mono)', fontWeight: 600, color: 'var(--n900)', background: 'var(--n100)', padding: '1px 5px', borderRadius: 2 }}>{c.score}/100</span>}
      {c.slot && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--brand-tx)', fontWeight: 600 }}>{c.slot}</span>}
      {c.rank && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--w-tx)', fontWeight: 600 }}>{c.rank}</span>}
      {c.exp  && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--i-tx)', fontWeight: 600 }}>{c.exp}</span>}
      {c.fee  && <span style={{ marginLeft: 'auto', fontSize: 10, fontFamily: 'var(--f-mono)', color: 'var(--s-tx)', fontWeight: 600 }}>{c.fee}</span>}
      {c.sid  && <span style={{ marginLeft: 'auto', fontSize: 9, fontFamily: 'var(--f-mono)', color: 'var(--n600)', fontWeight: 600 }}>{c.sid}</span>}
    </div>
    {c.kit && (
      <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
        <div className="bar-track" style={{ flex: 1, height: 3 }}>
          <div className="bar-fill" style={{ width: `${(parseInt(c.kit, 10) / 5) * 100}%` }}/>
        </div>
        <span style={{ fontSize: 9, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{c.kit}</span>
      </div>
    )}
  </div>
);

const AdmissionDetail = ({ data }) => (
  <div style={{ padding: 18 }}>
    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 18 }}>
      <Avatar initials={data.n.split(' ').map(w => w[0]).slice(0,2).join('')} size={48} tone="brand"/>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>APP-26-{(Math.abs(data.n.length * 137) % 9999).toString().padStart(4, '0')}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
          <Chip kind="brand">{data.g}</Chip>
          <Chip kind="n">English medium</Chip>
          <Chip kind="i" icon="user">parent: {data.p}</Chip>
        </div>
      </div>
    </div>

    <DetailSection title="Application form">
      {[
        ['Date of birth',     '12 Aug 2016'],
        ['Gender',            'Female'],
        ['Mother tongue',     'Hindi'],
        ['Previous school',   'St. Anthony\u2019s · Mumbai'],
        ['Previous grade',    'Grade 5 · 92%'],
        ['Address',           'Sector 14, Vasundhara, Ghaziabad'],
        ['Source',            'School website · Open House'],
      ].map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 12, padding: '7px 0', borderBottom: '1px dashed var(--n100)', fontSize: 12 }}>
          <span style={{ color: 'var(--n500)' }}>{k}</span>
          <span style={{ color: 'var(--n900)', fontWeight: 500 }}>{v}</span>
        </div>
      ))}
    </DetailSection>

    <DetailSection title="Documents">
      {[
        { l: 'Birth certificate',     s: 'verified',  by: 'Mr. Khanna · 22 May' },
        { l: 'Aadhaar (child)',       s: 'verified',  by: 'Mr. Khanna · 22 May' },
        { l: 'Aadhaar (parents)',     s: 'verified',  by: 'Mr. Khanna · 22 May' },
        { l: 'Previous TC',           s: 'pending',   by: 'awaiting from school'  },
        { l: 'Address proof',         s: 'verified',  by: 'Mr. Khanna · 22 May' },
        { l: 'Passport-size photo',   s: 'verified',  by: 'auto-validated' },
      ].map((d, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px dashed var(--n100)' }}>
          <Icon name={d.s === 'verified' ? 'circle-check' : 'hourglass'} size={14} stroke={2} style={{ color: d.s === 'verified' ? 'var(--s-ic)' : 'var(--w-ic)' }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--n900)' }}>{d.l}</div>
            <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{d.by}</div>
          </div>
          {d.s === 'pending' && <Btn kind="ghost" style={{ padding: '3px 7px', fontSize: 11 }}>request again</Btn>}
        </div>
      ))}
    </DetailSection>

    <DetailSection title="Notes thread">
      {[
        { who: 'Mr. Khanna', t: 'Documents verified except TC. Parent has emailed previous school.', w: '2d ago' },
        { who: 'Ms. Iyer',   t: 'Strong previous record. Move to shortlist if TC arrives by Fri.',     w: '1d ago' },
      ].map((n, i) => (
        <div key={i} style={{ padding: '8px 10px', background: 'var(--n50)', borderRadius: 2, marginBottom: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>
            <span style={{ fontWeight: 600, color: 'var(--n700)' }}>{n.who}</span>
            <span>{n.w}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--n800)', marginTop: 4, lineHeight: 1.4 }}>{n.t}</div>
        </div>
      ))}
      <textarea placeholder="add a note…" className="input" rows={2} style={{ resize: 'vertical', fontSize: 12, marginTop: 6 }}/>
    </DetailSection>

    <div style={{ position: 'sticky', bottom: 0, padding: 16, background: 'var(--n0)', borderTop: '1px solid var(--n200)', display: 'flex', gap: 8, marginLeft: -18, marginRight: -18, marginBottom: -18 }}>
      <Btn kind="ghost">request docs</Btn>
      <Btn kind="ghost" icon="x">reject</Btn>
      <Btn kind="primary" icon="arrow-right" style={{ marginLeft: 'auto' }}>move to shortlist</Btn>
    </div>
  </div>
);

const DetailSection = ({ title, children }) => (
  <div style={{ marginBottom: 18 }}>
    <div style={{ fontSize: 10, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 6 }}>{title.toUpperCase()}</div>
    {children}
  </div>
);

// -----------------------------------------------------------------
// E5 — Application Review (table + slide-out detail)
// -----------------------------------------------------------------
const ScreenE5Review = () => {
  const [detail, setDetail] = React.useState(null);
  const rows = [
    { n: 'Riya Saxena',     p: 'Mr. Saxena',     g: 'Grade 9',  d: '20 May', status: 'review',     docs: 'partial', rev: 'Mr. Khanna' },
    { n: 'Yuvraj Singh',    p: 'Col. Singh',     g: 'Grade 6',  d: '20 May', status: 'review',     docs: 'verified',rev: 'Mr. Khanna' },
    { n: 'Anaisha Patel',   p: 'Mrs. Patel',     g: 'Grade 11', d: '21 May', status: 'review',     docs: 'missing', rev: 'Mrs. Pillai' },
    { n: 'Devansh Kapoor',  p: 'Mrs. Kapoor',    g: 'Grade 6',  d: '18 May', status: 'shortlist', docs: 'verified',rev: 'Mr. Khanna' },
    { n: 'Pari Iyer',       p: 'Mr. Iyer',       g: 'Grade 9',  d: '18 May', status: 'shortlist', docs: 'verified',rev: 'Mrs. Pillai' },
    { n: 'Ishaan Joshi',    p: 'Mr. Joshi',      g: 'Grade 6',  d: '15 May', status: 'test',      docs: 'verified',rev: 'Mr. Khanna' },
    { n: 'Avani Rao',       p: 'Mr. Rao',        g: 'Grade 11', d: '15 May', status: 'test',      docs: 'verified',rev: 'Mrs. Pillai' },
    { n: 'Krish Nanda',     p: 'Mrs. Nanda',     g: 'Grade 9',  d: '14 May', status: 'result',    docs: 'verified',rev: 'Mr. Khanna' },
    { n: 'Aisha Khan',      p: 'Mrs. Khan',      g: 'Grade 6',  d: '12 May', status: 'merit',     docs: 'verified',rev: 'Mr. Khanna' },
    { n: 'Saira Hussain',   p: 'Mr. Hussain',    g: 'Grade 6',  d: '10 May', status: 'offer',     docs: 'verified',rev: 'Mr. Khanna' },
  ];
  const statusMap = { review: ['review','i'], shortlist: ['shortlisted','s'], test: ['test scheduled','brand'], result: ['result pending','w'], merit: ['merit list','w'], offer: ['offer issued','i'] };
  const [sel, setSel] = React.useState([]);
  const allSelected = sel.length === rows.length;
  const toggle = (i) => setSel(s => s.includes(i) ? s.filter(x => x !== i) : [...s, i]);

  return (
    <>
      <FilterBar
        filters={['All statuses', 'All grades', 'Last 30 days', 'All reviewers']}
        stats={`${rows.length} applications`}
        right={<>
          <Btn kind="secondary" icon="download">export csv</Btn>
          <Btn kind="primary" icon="plus">new application</Btn>
        </>}
      />

      <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2 }}>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 32, paddingLeft: 16 }}>
                <input type="checkbox" checked={allSelected} onChange={() => setSel(allSelected ? [] : rows.map((_, i) => i))}/>
              </th>
              <th>Student</th>
              <th>Parent</th>
              <th>Grade</th>
              <th>Applied</th>
              <th>Status</th>
              <th>Docs</th>
              <th>Reviewer</th>
              <th style={{ textAlign: 'right' }}></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} onClick={() => setDetail(r)} style={{ cursor: 'pointer', background: sel.includes(i) ? 'var(--brand-lt)' : 'transparent' }}>
                <td onClick={e => { e.stopPropagation(); toggle(i); }} style={{ paddingLeft: 16 }}>
                  <input type="checkbox" checked={sel.includes(i)} onChange={() => {}}/>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar initials={r.n.split(' ').map(w => w[0]).join('')} size={24}/>
                    <span style={{ fontWeight: 600, color: 'var(--n900)' }}>{r.n}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--n600)' }}>{r.p}</td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.g}</td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.d}</td>
                <td><Chip kind={statusMap[r.status][1]}>{statusMap[r.status][0]}</Chip></td>
                <td>
                  {r.docs === 'verified' && <Status kind="approved" label="verified"/>}
                  {r.docs === 'partial' && <Status kind="pending" label="partial"/>}
                  {r.docs === 'missing' && <Status kind="absent" label="missing"/>}
                </td>
                <td style={{ color: 'var(--n600)' }}>{r.rev}</td>
                <td style={{ textAlign: 'right' }}><Icon name="chevron-right" size={13} style={{ color: 'var(--n400)' }}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sel.length > 0 && (
        <div style={{
          position: 'sticky', bottom: 16,
          marginTop: 12, padding: '10px 16px',
          background: 'var(--n900)', color: 'var(--n0)', borderRadius: 2,
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: '0 8px 24px rgba(26,21,18,0.18)',
        }}>
          <span style={{ fontSize: 12, fontWeight: 600 }}>{sel.length} selected</span>
          <span style={{ width: 1, height: 18, background: 'var(--n700)' }}/>
          <Btn kind="dark">→ shortlist</Btn>
          <Btn kind="dark">request docs</Btn>
          <Btn kind="dark">assign reviewer</Btn>
          <Btn kind="danger" style={{ marginLeft: 'auto' }} icon="x">reject</Btn>
          <button onClick={() => setSel([])} style={{ background: 'transparent', border: 0, color: 'var(--n400)', cursor: 'pointer' }}>
            <Icon name="x" size={14} stroke={2}/>
          </button>
        </div>
      )}

      <SlideOver open={!!detail} onClose={() => setDetail(null)} title={detail?.n} subtitle={detail ? `${detail.g} · applied ${detail.d}` : ''}>
        {detail && <AdmissionDetail data={{ ...detail, docs: { v: 5, p: 1, m: 0 } }}/>}
      </SlideOver>
    </>
  );
};

// -----------------------------------------------------------------
// E6 — Test & Interview Scheduler (calendar)
// -----------------------------------------------------------------
const ScreenE6Scheduler = () => {
  const days = ['Mon 26', 'Tue 27', 'Wed 28', 'Thu 29', 'Fri 30', 'Sat 31'];
  const hours = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00'];
  // Sample slots indexed by [day][hour] -> { cap, booked, ids }
  const slots = {
    '0-1': { type: 'interview', cap: 4, booked: 4, room: 'Office A' },
    '0-3': { type: 'test',      cap: 8, booked: 6, room: 'Lab L-1' },
    '2-2': { type: 'interview', cap: 4, booked: 2, room: 'Office A' },
    '2-5': { type: 'test',      cap: 8, booked: 8, room: 'Lab L-2', full: true },
    '4-1': { type: 'interview', cap: 4, booked: 3, room: 'Office A' },
    '5-1': { type: 'test',      cap: 12,booked: 12,room: 'Hall', full: true },
    '5-2': { type: 'test',      cap: 12,booked: 7, room: 'Hall' },
    '5-4': { type: 'interview', cap: 6, booked: 5, room: 'Office A' },
  };

  return (
    <>
      <FilterBar
        filters={['Grade 6 cohort', 'May–June 2026']}
        stats="18 slots created · 47 bookings · 3 no-shows"
        right={<>
          <Btn kind="secondary" icon="calendar">view month</Btn>
          <Btn kind="secondary" icon="send">resend reminders</Btn>
          <Btn kind="primary" icon="plus">create slot</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Week of 26 May · slot grid" subtitle="drag to create · click to view bookings">
          <div style={{ display: 'grid', gridTemplateColumns: `60px repeat(${days.length}, 1fr)`, gap: 1, background: 'var(--n200)' }}>
            <div style={{ background: 'var(--n0)' }}></div>
            {days.map(d => (
              <div key={d} style={{ background: 'var(--n0)', padding: '8px 6px', textAlign: 'center', fontSize: 11, fontWeight: 600, color: 'var(--n700)' }}>{d}</div>
            ))}
            {hours.map((h, hi) => (
              <React.Fragment key={hi}>
                <div style={{ background: 'var(--n0)', padding: '12px 6px', textAlign: 'right', fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{h}</div>
                {days.map((d, di) => {
                  const k = `${di}-${hi}`;
                  const s = slots[k];
                  return (
                    <div key={di} style={{ background: 'var(--n0)', padding: 4, minHeight: 48 }}>
                      {s && (
                        <div style={{
                          background: s.full ? 'var(--n100)' : s.type === 'test' ? 'var(--brand-lt)' : 'var(--i-bg)',
                          border: `1px solid ${s.full ? 'var(--n300)' : s.type === 'test' ? 'var(--brand)' : 'var(--i-bd)'}`,
                          borderRadius: 2, padding: '4px 6px', cursor: 'pointer',
                        }}>
                          <div style={{ fontSize: 9, fontWeight: 700, color: s.type === 'test' ? 'var(--brand-tx)' : 'var(--i-tx)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.type}</div>
                          <div style={{ fontSize: 11, fontFamily: 'var(--f-mono)', fontWeight: 600, color: s.full ? 'var(--n500)' : 'var(--n900)', marginTop: 2 }}>{s.booked}/{s.cap}</div>
                          {s.full && <div style={{ fontSize: 8, color: 'var(--n500)', fontWeight: 600 }}>FULL</div>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Card title="Sat 31 · 10:00 · Test (Hall)" subtitle="12 of 12 booked · FULL">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { n: 'Ishaan Joshi',   g: 'Grade 6', s: 'booked' },
                { n: 'Veer Ahuja',     g: 'Grade 6', s: 'booked' },
                { n: 'Tara Bhalla',    g: 'Grade 6', s: 'booked' },
                { n: 'Arjun Mehta',    g: 'Grade 6', s: 'sent' },
                { n: 'Aadhya Verma',   g: 'Grade 6', s: 'sent' },
              ].map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', background: 'var(--n50)', borderRadius: 2 }}>
                  <Avatar initials={r.n.split(' ').map(w => w[0]).join('')} size={22}/>
                  <span style={{ flex: 1, fontSize: 12, fontWeight: 500 }}>{r.n}</span>
                  {r.s === 'booked' ? <Status kind="approved" label="confirmed"/> : <Status kind="pending" label="invited"/>}
                </div>
              ))}
              <div style={{ fontSize: 10, color: 'var(--n500)', textAlign: 'center', padding: '4px 0', fontFamily: 'var(--f-mono)' }}>+7 more</div>
            </div>
          </Card>

          <Card title="Reminder cadence" subtitle="automated">
            {[
              { t: '7 days before', c: 'Email + SMS' },
              { t: '1 day before',  c: 'Push + SMS' },
              { t: 'Morning of',    c: 'Push at 7:00 AM' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: i < 2 ? '1px dashed var(--n100)' : 'none', fontSize: 12 }}>
                <span style={{ color: 'var(--n700)', fontWeight: 500 }}>{r.t}</span>
                <span style={{ fontFamily: 'var(--f-mono)', color: 'var(--n500)' }}>{r.c}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E7 — Merit List & Waitlist
// -----------------------------------------------------------------
const ScreenE7Merit = () => {
  const rows = [
    { r: 1,  n: 'Pari Iyer',       t: 92, iv: 89, total: 91.0, status: 'merit',    offer: 'accepted' },
    { r: 2,  n: 'Devansh Kapoor',  t: 88, iv: 86, total: 87.4, status: 'merit',    offer: 'accepted' },
    { r: 3,  n: 'Aisha Khan',      t: 85, iv: 88, total: 86.2, status: 'merit',    offer: 'issued'   },
    { r: 4,  n: 'Kabir Sinha',     t: 86, iv: 84, total: 85.4, status: 'merit',    offer: 'issued'   },
    { r: 5,  n: 'Riya Saxena',     t: 82, iv: 88, total: 84.4, status: 'merit',    offer: 'expired'  },
    { r: 6,  n: 'Avani Rao',       t: 84, iv: 82, total: 83.2, status: 'merit',    offer: 'issued'   },
    { r: 7,  n: 'Krish Nanda',     t: 80, iv: 84, total: 81.6, status: 'merit',    offer: 'declined' },
    { r: 8,  n: 'Rudra Sharma',    t: 78, iv: 82, total: 79.6, status: 'waitlist', offer: null      },
    { r: 9,  n: 'Anaisha Patel',   t: 80, iv: 76, total: 78.4, status: 'waitlist', offer: null      },
    { r: 10, n: 'Yuvraj Singh',    t: 76, iv: 78, total: 76.8, status: 'waitlist', offer: null      },
    { r: 11, n: 'Kiara Bose',      t: 72, iv: 74, total: 72.8, status: 'rejected', offer: null      },
  ];
  const statusMap = { merit: ['merit','s'], waitlist: ['waitlist','w'], rejected: ['rejected','d'] };
  const offerMap  = { accepted: ['accepted','s'], issued: ['issued','i'], expired: ['expired','w'], declined: ['declined','d'] };

  return (
    <>
      <FilterBar
        filters={['Grade 6 · 26 seats', 'AY 2026–27']}
        stats="Cutoff · 80.0 · 11 ranked · 4 accepted · 3 waiting"
        right={<>
          <Btn kind="secondary" icon="download">export merit list</Btn>
          <Btn kind="secondary">edit cutoff</Btn>
          <Btn kind="primary">publish list</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Merit & waitlist · Grade 6" subtitle="drag rows to reorder waitlist · click to issue offer">
          <table className="tbl">
            <thead>
              <tr>
                <th style={{ width: 30, paddingLeft: 16 }}></th>
                <th style={{ width: 40 }}>Rank</th>
                <th>Student</th>
                <th style={{ textAlign: 'right' }}>Test /100</th>
                <th style={{ textAlign: 'right' }}>Iv /100</th>
                <th style={{ textAlign: 'right' }}>Total</th>
                <th>Status</th>
                <th>Offer</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} style={{ background: r.status === 'merit' && r.r <= 4 ? 'var(--s-bg)' : r.status === 'rejected' ? 'var(--n50)' : 'transparent', opacity: r.status === 'rejected' ? 0.7 : 1 }}>
                  <td style={{ paddingLeft: 16, color: 'var(--n400)', cursor: 'grab' }}>
                    {r.status === 'waitlist' ? '⋮⋮' : ''}
                  </td>
                  <td style={{ fontFamily: 'var(--f-mono)', fontWeight: 700, fontSize: 13, color: r.r <= 4 ? 'var(--s-tx)' : 'var(--n700)' }}>#{r.r}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar initials={r.n.split(' ').map(w => w[0]).join('')} size={24}/>
                      <span style={{ fontWeight: 600, color: 'var(--n900)' }}>{r.n}</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.t}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.iv}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700, color: 'var(--n900)' }}>{r.total.toFixed(1)}</td>
                  <td><Chip kind={statusMap[r.status][1]}>{statusMap[r.status][0]}</Chip></td>
                  <td>{r.offer ? <Chip kind={offerMap[r.offer][1]}>{offerMap[r.offer][0]}</Chip> : <span style={{ color: 'var(--n400)' }}>—</span>}</td>
                  <td style={{ textAlign: 'right' }}>
                    {r.offer === null && <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>issue offer</Btn>}
                    {r.offer === 'expired' && <Btn kind="secondary" style={{ padding: '3px 8px', fontSize: 11 }}>re-issue</Btn>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Offer letter preview" subtitle="auto-generated · template OFFER-26">
          <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', padding: 14, fontSize: 11, color: 'var(--n800)', lineHeight: 1.6 }}>
            <div style={{ textAlign: 'center', fontFamily: 'var(--f-display)', fontSize: 16, fontWeight: 600 }}>Modern Public School</div>
            <div style={{ textAlign: 'center', fontSize: 9, color: 'var(--n500)', fontFamily: 'var(--f-mono)', letterSpacing: '0.08em', marginTop: 2 }}>OFFER OF ADMISSION · AY 2026–27</div>
            <div style={{ height: 1, background: 'var(--n200)', margin: '12px 0' }}/>
            <p style={{ margin: 0 }}>Dear <strong>Mrs. Kapoor</strong>,</p>
            <p style={{ margin: '8px 0' }}>We are pleased to offer admission to <strong>Devansh Kapoor</strong> in <strong>Grade 6</strong> for the academic year 2026–27.</p>
            <p style={{ margin: '8px 0' }}>Kindly confirm acceptance by paying the seat reservation fee of <strong>₹ 42,000</strong> on or before:</p>
            <div style={{ background: 'var(--w-bg)', border: '0.5px solid var(--w-bd)', padding: 8, borderRadius: 2, marginTop: 6, textAlign: 'center' }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--w-tx)', letterSpacing: '0.1em' }}>DEADLINE</div>
              <div style={{ fontFamily: 'var(--f-display)', fontSize: 16, color: 'var(--w-tx)', fontWeight: 500 }}>03 June 2026</div>
            </div>
            <p style={{ margin: '12px 0 0', fontSize: 10, color: 'var(--n500)' }}>signed digitally by Ms. K. Iyer, Principal</p>
          </div>
          <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
            <Btn kind="secondary" icon="eye" full>preview</Btn>
            <Btn kind="primary" icon="send" full>send offer</Btn>
          </div>
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E8 — Seat Confirmation & Onboarding
// -----------------------------------------------------------------
const ScreenE8Onboarding = () => {
  const rows = [
    { n: 'Pari Iyer',       offered: '02 May', deadline: '15 May', paid: '12 May', amount: '42,000', sid: 'STU-26-0142', kit: 5 },
    { n: 'Devansh Kapoor',  offered: '02 May', deadline: '15 May', paid: '14 May', amount: '42,000', sid: 'STU-26-0143', kit: 4 },
    { n: 'Aisha Khan',      offered: '10 May', deadline: '03 Jun', paid: null,     amount: '42,000', sid: null,          kit: 0 },
    { n: 'Kabir Sinha',     offered: '10 May', deadline: '03 Jun', paid: null,     amount: '42,000', sid: null,          kit: 0 },
    { n: 'Avani Rao',       offered: '12 May', deadline: '05 Jun', paid: '20 May', amount: '52,000', sid: 'STU-26-0144', kit: 3 },
    { n: 'Saira Hussain',   offered: '08 May', deadline: '01 Jun', paid: '11 May', amount: '42,000', sid: 'STU-26-0140', kit: 5 },
    { n: 'Manav Gupta',     offered: '10 May', deadline: '05 Jun', paid: null,     amount: '52,000', sid: null,          kit: 0 },
  ];
  const kitSteps = ['App downloaded', 'Profile completed', 'Documents uploaded', 'Handbook acknowledged', 'Kit collected'];

  return (
    <>
      <FilterBar
        filters={['AY 2026–27', 'All grades']}
        stats="40 offers · 28 paid · 12 awaiting · ₹ 11.8 L collected"
        right={<>
          <Btn kind="secondary" icon="send">remind unpaid</Btn>
          <Btn kind="secondary" icon="download">export ledger</Btn>
        </>}
      />

      <Card title="Seat confirmation tracker" subtitle="payment + auto-issued Student ID + parent onboarding">
        <table className="tbl">
          <thead>
            <tr>
              <th>Student</th>
              <th>Offered</th>
              <th>Deadline</th>
              <th>Payment</th>
              <th style={{ textAlign: 'right' }}>Amount</th>
              <th>Student ID</th>
              <th>Onboarding</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const overdue = !r.paid && r.deadline.includes('Jun');
              return (
                <tr key={i} style={{ background: overdue ? 'var(--w-bg)' : 'transparent' }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar initials={r.n.split(' ').map(w => w[0]).join('')} size={24}/>
                      <span style={{ fontWeight: 600, color: 'var(--n900)' }}>{r.n}</span>
                    </div>
                  </td>
                  <td style={{ fontFamily: 'var(--f-mono)' }}>{r.offered}</td>
                  <td style={{ fontFamily: 'var(--f-mono)', color: overdue ? 'var(--w-tx)' : 'var(--n700)' }}>{r.deadline}</td>
                  <td>
                    {r.paid ? <Status kind="paid" label={`paid · ${r.paid}`}/> : <Status kind="pending" label="awaiting"/>}
                  </td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>₹ {r.amount}</td>
                  <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: r.sid ? 'var(--brand-tx)' : 'var(--n400)' }}>{r.sid || '—'}</td>
                  <td>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ display: 'flex', gap: 2 }}>
                        {kitSteps.map((_, si) => (
                          <span key={si} style={{ width: 12, height: 4, background: si < r.kit ? 'var(--brand)' : 'var(--n200)', borderRadius: 1 }}/>
                        ))}
                      </div>
                      <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{r.kit}/5</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Card title="Parent onboarding · 5-step checklist" subtitle="completion across all confirmed seats">
          {kitSteps.map((step, i) => {
            const done = 28 - i * 4;
            return (
              <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', borderBottom: i < 4 ? '1px dashed var(--n100)' : 'none' }}>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)', width: 16 }}>{i + 1}.</span>
                <span style={{ flex: 1, fontSize: 12, color: 'var(--n900)' }}>{step}</span>
                <div className="bar-track" style={{ width: 120, height: 4 }}>
                  <div className="bar-fill" style={{ width: `${(done / 28) * 100}%` }}/>
                </div>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, color: 'var(--n700)', width: 50, textAlign: 'right' }}>{done}/28</span>
              </div>
            );
          })}
        </Card>

        <Card title="Auto-assignment rules" subtitle="on payment received">
          {[
            { t: 'Generate Student ID',  d: 'pattern: STU-{AY}-{seq}',                k: 's' },
            { t: 'Assign class',         d: 'matched by grade & medium',              k: 's' },
            { t: 'Assign section',       d: 'round-robin · balance gender ratio',     k: 's' },
            { t: 'Create parent login',  d: 'temporary password sent via SMS',         k: 's' },
            { t: 'Issue ID card',        d: 'queued to print batch · weekly',          k: 'i' },
            { t: 'Add to PTM cadence',   d: 'enrol in upcoming PTM cycle',             k: 'i' },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: i < 5 ? '1px dashed var(--n100)' : 'none' }}>
              <Icon name={r.k === 's' ? 'circle-check' : 'clock'} size={14} stroke={2} style={{ color: r.k === 's' ? 'var(--s-ic)' : 'var(--i-ic)' }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: 'var(--n900)', fontWeight: 500 }}>{r.t}</div>
                <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{r.d}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </>
  );
};

Object.assign(window, { ScreenE4Pipeline, ScreenE5Review, ScreenE6Scheduler, ScreenE7Merit, ScreenE8Onboarding });
