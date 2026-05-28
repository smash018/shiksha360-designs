// =================================================================
// HR · COMMS · TRANSFERS · SETTINGS · AUDIT
// E34 Staff · E35 Payroll · E36 Broadcast · E37 TC · E38 Settings · Audit Log
// =================================================================

// -----------------------------------------------------------------
// E34 — Staff Management (directory + profile)
// -----------------------------------------------------------------
const ScreenE34Staff = () => {
  const [selected, setSelected] = React.useState(null);
  const staff = [
    { id: 'EMP-014', n: 'Ms. Kavita Iyer',     r: 'Principal',   d: 'Administration', s: 'Physics',           e: 'kavita.iyer@mps.in',   exp: 18, leave: { sick: 6, casual: 4, earned: 24 } },
    { id: 'EMP-022', n: 'Mr. S. Rao',          r: 'HoD',         d: 'Mathematics',    s: 'Mathematics',       e: 's.rao@mps.in',         exp: 14, leave: { sick: 8, casual: 6, earned: 18 } },
    { id: 'EMP-031', n: 'Mrs. Maria D\u2019Souza', r: 'Sr. Teacher', d: 'Languages', s: 'English',            e: 'maria@mps.in',         exp: 12, leave: { sick: 4, casual: 5, earned: 21 } },
    { id: 'EMP-045', n: 'Mr. Anil Kapoor',     r: 'Sr. Teacher', d: 'Sciences',       s: 'Chemistry',         e: 'anil.k@mps.in',        exp: 9,  leave: { sick: 10, casual: 8, earned: 14 } },
    { id: 'EMP-052', n: 'Ms. Riya Pillai',     r: 'Teacher',     d: 'Sciences',       s: 'Biology',           e: 'riya@mps.in',          exp: 6,  leave: { sick: 12, casual: 8, earned: 10 } },
    { id: 'EMP-058', n: 'Mr. Aditya Verma',    r: 'Teacher',     d: 'Social',         s: 'Social Studies',    e: 'aditya@mps.in',        exp: 7,  leave: { sick: 9, casual: 7, earned: 12 } },
    { id: 'EMP-061', n: 'Ms. Priya Banerjee',  r: 'Teacher',     d: 'Languages',      s: 'Hindi',             e: 'priya@mps.in',         exp: 8,  leave: { sick: 10, casual: 6, earned: 15 } },
    { id: 'EMP-064', n: 'Mr. Aman Khanna',     r: 'Teacher',     d: 'Physical Edu.',  s: 'P.E.',              e: 'aman.k@mps.in',        exp: 5,  leave: { sick: 11, casual: 9, earned: 11 } },
  ];

  return (
    <>
      <FilterBar
        filters={['All staff (42)', 'All departments', 'Teaching staff']}
        stats="42 staff · 28 teaching · 8 admin · 6 support"
        right={<>
          <Btn kind="secondary" icon="download">export directory</Btn>
          <Btn kind="primary" icon="plus">add staff</Btn>
        </>}
      />

      <Card title="Staff directory" pad={0}>
        <table className="tbl">
          <thead><tr><th>Employee</th><th>Role</th><th>Department</th><th>Subjects</th><th>Email</th><th>Experience</th><th>Leave balance</th><th></th></tr></thead>
          <tbody>
            {staff.map((s, i) => (
              <tr key={s.id} onClick={() => setSelected(s)} style={{ cursor: 'pointer' }}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar initials={s.n.split(' ').map(w => w[0].replace(/[^A-Z]/i,'')).filter(Boolean).slice(0,2).join('')} size={26} tone={s.r === 'Principal' ? 'brand' : 'n'}/>
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--n900)' }}>{s.n}</div>
                      <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{s.id}</div>
                    </div>
                  </div>
                </td>
                <td><Chip kind={s.r === 'Principal' ? 'brand' : 'n'}>{s.r}</Chip></td>
                <td style={{ color: 'var(--n600)' }}>{s.d}</td>
                <td style={{ color: 'var(--n600)', fontSize: 11 }}>{s.s}</td>
                <td style={{ color: 'var(--n500)', fontSize: 11, fontFamily: 'var(--f-mono)' }}>{s.e}</td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{s.exp}y</td>
                <td>
                  <div style={{ display: 'flex', gap: 4, fontFamily: 'var(--f-mono)', fontSize: 10 }}>
                    <span style={{ background: 'var(--w-bg)', color: 'var(--w-tx)', padding: '1px 5px', borderRadius: 2 }}>S {s.leave.sick}</span>
                    <span style={{ background: 'var(--i-bg)', color: 'var(--i-tx)', padding: '1px 5px', borderRadius: 2 }}>C {s.leave.casual}</span>
                    <span style={{ background: 'var(--brand-lt)', color: 'var(--brand-tx)', padding: '1px 5px', borderRadius: 2 }}>E {s.leave.earned}</span>
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}><Icon name="chevron-right" size={13} style={{ color: 'var(--n400)' }}/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <SlideOver open={!!selected} onClose={() => setSelected(null)} title={selected?.n} subtitle={selected ? `${selected.id} · ${selected.r}` : ''}>
        {selected && <StaffDetail s={selected}/>}
      </SlideOver>
    </>
  );
};

const StaffDetail = ({ s }) => (
  <div style={{ padding: 18 }}>
    <div style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
      <Avatar initials={s.n.split(' ').map(w => w[0].replace(/[^A-Z]/i,'')).filter(Boolean).slice(0,2).join('')} size={52} tone="brand"/>
      <div>
        <div style={{ fontFamily: 'var(--f-display)', fontSize: 20, fontWeight: 500 }}>{s.n}</div>
        <div style={{ fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{s.id} · {s.r}</div>
        <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
          <Chip kind="brand">{s.d}</Chip>
          <Chip kind="n">{s.exp} yrs experience</Chip>
        </div>
      </div>
    </div>

    {[
      { l: 'PERSONAL', rows: [['Date of birth', '14 Mar 1985'], ['Gender','Female'], ['Phone','+91 98••• ••442'], ['Email', s.e], ['Address','Sector 21, Vasundhara, Ghaziabad'], ['Emergency contact','Mr. Iyer · +91 99••• ••918']] },
      { l: 'QUALIFICATIONS', rows: [['Highest qualification','M.Sc. Physics · IIT Delhi · 2010'], ['B.Ed','Delhi University · 2011'], ['Certifications','CBSE master trainer · 2018']] },
      { l: 'EMPLOYMENT', rows: [['Joined','12 Jul 2018'], ['Role at joining','Sr. Teacher · Physics'], ['Current role since','01 Apr 2024'], ['Reports to','Board of Governors']] },
      { l: 'LEAVE BALANCE · 2026', rows: [['Sick leave',`${s.leave.sick} of 12 remaining`], ['Casual leave',`${s.leave.casual} of 10 remaining`], ['Earned leave',`${s.leave.earned} of 24 remaining`]] },
    ].map(g => (
      <div key={g.l} style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 10, color: 'var(--n500)', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 6 }}>{g.l}</div>
        {g.rows.map(([k, v]) => (
          <div key={k} style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 12, padding: '6px 0', borderBottom: '1px dashed var(--n100)', fontSize: 12 }}>
            <span style={{ color: 'var(--n500)' }}>{k}</span>
            <span style={{ color: 'var(--n900)', fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
    ))}

    <div className="eyebrow" style={{ marginBottom: 8 }}>DOCUMENTS</div>
    {[
      { l: 'Joining letter',          v: true },
      { l: 'Highest degree · scan',   v: true },
      { l: 'Aadhaar',                  v: true },
      { l: 'PAN',                      v: true },
      { l: 'Police verification',     v: true },
      { l: 'Latest qualification renewal', v: false },
    ].map((d, i) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: i < 5 ? '1px dashed var(--n100)' : 'none' }}>
        <Icon name={d.v ? 'circle-check' : 'alert-triangle'} size={12} stroke={2.4} style={{ color: d.v ? 'var(--s-ic)' : 'var(--w-ic)' }}/>
        <span style={{ flex: 1, fontSize: 12 }}>{d.l}</span>
        {d.v && <Btn kind="ghost" style={{ padding: '2px 7px', fontSize: 11 }} icon="download">view</Btn>}
        {!d.v && <Btn kind="secondary" style={{ padding: '2px 7px', fontSize: 11 }}>request</Btn>}
      </div>
    ))}
  </div>
);

// -----------------------------------------------------------------
// E35 — Payroll
// -----------------------------------------------------------------
const ScreenE35Payroll = () => {
  const rows = [
    { n: 'Ms. Kavita Iyer',  r: 'Principal',   basic: 120000, hra: 48000, da: 12000, allow: 8000,  deduct: 21000, days: 30, slip: 'sent' },
    { n: 'Mr. S. Rao',       r: 'HoD',         basic: 92000,  hra: 36800, da: 9200,  allow: 6000,  deduct: 16800, days: 30, slip: 'sent' },
    { n: 'Mrs. D\u2019Souza',r: 'Sr. Teacher', basic: 72000,  hra: 28800, da: 7200,  allow: 4500,  deduct: 12800, days: 28, slip: 'pending', note: '2 days leave' },
    { n: 'Mr. Kapoor',       r: 'Sr. Teacher', basic: 68000,  hra: 27200, da: 6800,  allow: 4200,  deduct: 12100, days: 30, slip: 'sent' },
    { n: 'Ms. Pillai',       r: 'Teacher',     basic: 54000,  hra: 21600, da: 5400,  allow: 3200,  deduct: 9400,  days: 30, slip: 'sent' },
    { n: 'Mr. Verma',        r: 'Teacher',     basic: 56000,  hra: 22400, da: 5600,  allow: 3200,  deduct: 9700,  days: 30, slip: 'sent' },
    { n: 'Ms. Banerjee',     r: 'Teacher',     basic: 58000,  hra: 23200, da: 5800,  allow: 3300,  deduct: 10100, days: 30, slip: 'sent' },
    { n: 'Mr. Khanna',       r: 'Teacher',     basic: 50000,  hra: 20000, da: 5000,  allow: 3000,  deduct: 8800,  days: 30, slip: 'pending' },
  ];
  const totals = rows.reduce((a, r) => ({
    gross: a.gross + r.basic + r.hra + r.da + r.allow,
    ded:   a.ded + r.deduct,
    net:   a.net + r.basic + r.hra + r.da + r.allow - r.deduct,
  }), { gross: 0, ded: 0, net: 0 });

  return (
    <>
      <FilterBar
        filters={['May 2026', 'All staff (42)']}
        stats="42 employees · ₹ 38.4 L gross · ₹ 6.8 L deductions · ₹ 31.6 L net"
        right={<>
          <Btn kind="secondary" icon="refresh">recalculate</Btn>
          <Btn kind="primary" icon="send">distribute payslips · 42</Btn>
        </>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="GROSS THIS MONTH" big={`₹ ${(totals.gross / 100000).toFixed(2)}`} unit="L · sample" delta="42 employees" deltaKind="s"/>
        <Metric eyebrow="DEDUCTIONS"       big={`₹ ${(totals.ded / 100000).toFixed(2)}`}   unit="L · sample" delta="PF · TDS · insurance" deltaKind="i"/>
        <Metric eyebrow="NET PAYABLE"      big={`₹ ${(totals.net / 100000).toFixed(2)}`}   unit="L · sample" delta="payable by 5 Jun" deltaKind="s"/>
        <Metric eyebrow="PAYSLIPS SENT"    big="40"  unit="/ 42" delta="2 pending review" deltaKind="w" icon="hourglass"/>
      </div>

      <Card title="May 2026 · payroll run" subtitle="based on attendance + salary structure">
        <table className="tbl">
          <thead><tr>
            <th>Employee</th><th>Role</th><th style={{ textAlign: 'right' }}>Days</th>
            <th style={{ textAlign: 'right' }}>Basic</th><th style={{ textAlign: 'right' }}>HRA</th>
            <th style={{ textAlign: 'right' }}>DA</th><th style={{ textAlign: 'right' }}>Allow.</th>
            <th style={{ textAlign: 'right' }}>Deduct.</th><th style={{ textAlign: 'right' }}>Net</th>
            <th>Payslip</th>
          </tr></thead>
          <tbody>
            {rows.map((r, i) => {
              const gross = r.basic + r.hra + r.da + r.allow;
              const net = gross - r.deduct;
              return (
                <tr key={i}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{r.n}</div>
                    {r.note && <div style={{ fontSize: 10, color: 'var(--w-tx)', fontWeight: 600 }}>{r.note}</div>}
                  </td>
                  <td><Chip kind="n">{r.r}</Chip></td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.days}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.basic.toLocaleString('en-IN')}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.hra.toLocaleString('en-IN')}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.da.toLocaleString('en-IN')}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)' }}>{r.allow.toLocaleString('en-IN')}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', color: 'var(--d-tx)' }}>−{r.deduct.toLocaleString('en-IN')}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 700 }}>₹ {net.toLocaleString('en-IN')}</td>
                  <td>
                    {r.slip === 'sent' && <Status kind="approved" label="sent"/>}
                    {r.slip === 'pending' && <Status kind="pending" label="pending"/>}
                  </td>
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
// E36 — Broadcast Manager
// -----------------------------------------------------------------
const ScreenE36Broadcast = () => (
  <>
    <FilterBar
      filters={['All broadcasts', 'Last 30 days']}
      stats="42 sent this month · 38 delivered · 31 read · 2 urgent"
      right={<Btn kind="primary" icon="plus">compose new</Btn>}
    />

    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 12 }}>
      <Card title="Compose broadcast" subtitle="urgent broadcasts override Do-Not-Disturb on Parent App">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 4 }}>SUBJECT</div>
            <input className="input" defaultValue="School closed tomorrow · heavy rain alert"/>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 4 }}>BODY</div>
            <textarea className="input" rows={5} defaultValue="Dear parents, due to the heavy rainfall warning issued by the IMD for Ghaziabad, the school will remain closed on Friday, 30 May 2026. Online classes will continue as per the regular timetable. Please ensure your child's device is charged and connected. — Principal"/>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>AUDIENCE</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[
                  { l: 'Whole school',         on: true },
                  { l: 'Grade VI only',        on: false },
                  { l: 'Class IX-B',           on: false },
                  { l: 'Specific list',        on: false },
                ].map((a, i) => (
                  <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                    <input type="radio" defaultChecked={a.on} name="audience"/>
                    <span>{a.l}</span>
                  </label>
                ))}
              </div>
              <div style={{ marginTop: 6, fontSize: 11, color: 'var(--brand-tx)', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>→ 681 parents + 247 students will receive</div>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>CHANNELS</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[
                  { l: 'Push notification', on: true,  i: 'bell' },
                  { l: 'SMS',                on: true,  i: 'send' },
                  { l: 'Email',              on: true,  i: 'mail' },
                  { l: 'In-app banner',      on: false, i: 'megaphone' },
                ].map((c, i) => (
                  <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked={c.on}/>
                    <Icon name={c.i} size={12} stroke={1.8} style={{ color: 'var(--n500)' }}/>
                    <span>{c.l}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="alert alert-d" style={{ padding: '10px 12px', alignItems: 'center' }}>
            <Icon name="alert-triangle" size={14} stroke={2} style={{ color: 'var(--d-ic)', flexShrink: 0 }}/>
            <div style={{ flex: 1, fontSize: 12 }}>
              <strong>Mark as urgent · Tier-1 alert</strong>
              <div style={{ fontSize: 11, opacity: 0.85 }}>Overrides DND on Parent App · use sparingly · auto-logs reason</div>
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked/> urgent
            </label>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn kind="secondary">save as draft</Btn>
            <Btn kind="secondary">schedule</Btn>
            <Btn kind="primary" icon="send" style={{ marginLeft: 'auto' }}>send now</Btn>
          </div>
        </div>
      </Card>

      <Card title="Recent broadcasts" subtitle="searchable archive">
        {[
          { d: '27 May · 10:05', t: 'Annual day rehearsal',          to: 'whole school', delivered: 681, read: 542, ch: 'push · sms', urgent: false },
          { d: '24 May · 16:30', t: 'PTM bookings open',              to: 'Class X',      delivered: 82,  read: 78,  ch: 'push',       urgent: false },
          { d: '21 May · 9:15',  t: 'Mid-term schedule released',     to: 'IX & X',       delivered: 181, read: 165, ch: 'push · email',urgent: false },
          { d: '18 May · 12:00', t: 'Vacation list · summer break',   to: 'all parents',  delivered: 681, read: 624, ch: 'push · email',urgent: false },
          { d: '12 May · 14:42', t: 'Emergency · early dismissal',    to: 'whole school', delivered: 681, read: 658, ch: 'push · sms · email', urgent: true },
        ].map((b, i) => (
          <div key={i} style={{ padding: '12px 0', borderBottom: i < 4 ? '1px dashed var(--n100)' : 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)', display: 'flex', alignItems: 'center', gap: 6 }}>
                {b.urgent && <Chip kind="d" icon="alert-triangle">urgent</Chip>}
                {b.t}
              </div>
              <span style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{b.d}</span>
            </div>
            <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>
              <span>{b.to} · {b.ch}</span>
              <span><span style={{ color: 'var(--s-tx)' }}>{b.delivered} sent</span> · <span style={{ color: 'var(--brand-tx)' }}>{b.read} read</span></span>
            </div>
          </div>
        ))}
      </Card>
    </div>
  </>
);

// -----------------------------------------------------------------
// E37 — TC & Transfer
// -----------------------------------------------------------------
const ScreenE37Transfer = () => (
  <>
    <FilterBar
      filters={['Outgoing TCs', 'AY 2026–27']}
      stats="12 issued · 4 incoming USI lookups this month"
      right={<>
        <Btn kind="secondary" icon="search">USI lookup · incoming</Btn>
        <Btn kind="primary" icon="plus">new TC</Btn>
      </>}
    />

    <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 12 }}>
      <Card title="Transfer Certificate · live preview" subtitle="template · OFFICIAL-CBSE-TC">
        <div style={{ background: 'var(--n0)', border: '2px solid var(--n900)', padding: 22, fontFamily: 'var(--f-body)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 20, fontWeight: 600 }}>Modern Public School</div>
            <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>SECTOR 14 · VASUNDHARA · GHAZIABAD · CBSE AFFILIATION NO. 2730032</div>
          </div>
          <div style={{ textAlign: 'center', margin: '14px 0', padding: '6px 0', background: 'var(--n900)', color: 'var(--n0)', fontWeight: 700, letterSpacing: '0.12em', fontSize: 12 }}>
            TRANSFER CERTIFICATE
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontFamily: 'var(--f-mono)', color: 'var(--n500)' }}>
            <span>TC No: TC-26-0027</span><span>Date: 28 May 2026</span>
          </div>

          <table style={{ width: '100%', fontSize: 11, marginTop: 14, borderCollapse: 'collapse' }}>
            <tbody>
              {[
                ['1', 'Name of pupil',                         'KABIR PATEL'],
                ['2', 'Father\u2019s name',                    'MR. ROHIT PATEL'],
                ['3', 'Mother\u2019s name',                    'MRS. SHEFALI PATEL'],
                ['4', 'Date of birth (in figures)',             '08 SEP 2011'],
                ['5', 'Date of birth (in words)',               'EIGHTH SEPTEMBER, TWO THOUSAND ELEVEN'],
                ['6', 'Nationality · Religion · Category',      'INDIAN · HINDU · GENERAL'],
                ['7', 'Date of admission',                      '12 APR 2022'],
                ['8', 'Class in which admitted',                'CLASS VI'],
                ['9', 'Class in which studying / left',         'CLASS IX-B'],
                ['10','Whether failed in any class',            'NO'],
                ['11','Subjects studied',                       'ENGLISH · HINDI · MATHS · SCIENCE · SOCIAL · SANSKRIT'],
                ['12','Whether qualified for promotion',        'YES · PROMOTED'],
                ['13','Attendance in current year',             '186 of 224 days · 83%'],
                ['14','Date of leaving',                        '28 MAY 2026'],
                ['15','Reason for leaving',                     'PARENT TRANSFER · MUMBAI'],
                ['16','Conduct',                                'GOOD'],
              ].map(([no, k, v], i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--n200)' }}>
                  <td style={{ padding: 5, color: 'var(--n500)', width: 24, fontFamily: 'var(--f-mono)' }}>{no}</td>
                  <td style={{ padding: 5, color: 'var(--n500)', width: 220 }}>{k}</td>
                  <td style={{ padding: 5, fontWeight: 600, fontFamily: 'var(--f-mono)', fontSize: 10 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', fontSize: 9, color: 'var(--n500)' }}>
            <div><div style={{ borderTop: '1px solid var(--n400)', width: 120, marginTop: 24 }}/>Class Teacher</div>
            <div><div style={{ borderTop: '1px solid var(--n400)', width: 120, marginTop: 24 }}/>Examination Cell</div>
            <div><div style={{ borderTop: '1px solid var(--n400)', width: 120, marginTop: 24 }}/>Principal & Seal</div>
          </div>
        </div>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Card title="Incoming · USI lookup" subtitle="search any Shiksha360 school's records">
          <input className="input" placeholder="paste USI · 10-digit code"/>
          <Btn kind="primary" icon="search" full style={{ marginTop: 8 }}>find student</Btn>

          <div className="eyebrow" style={{ marginTop: 18, marginBottom: 8 }}>RECENT LOOKUPS</div>
          {[
            { u: '0428192', n: 'Akshara Joshi · Grade IX', s: 'St. Xavier\u2019s · Mumbai',  w: '2d ago', state: 'pulled' },
            { u: '0511207', n: 'Yash Bansal · Grade VI',    s: 'DAV Public · Pune',           w: '4d ago', state: 'requested' },
            { u: '0314409', n: 'Mira Pradhan · Grade XI',   s: 'St. Mary\u2019s · Bangalore',  w: '1w ago', state: 'expired' },
          ].map((r, i) => (
            <div key={i} style={{ padding: '8px 10px', background: 'var(--n50)', borderRadius: 2, marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{r.n}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 10, color: 'var(--n500)' }}>{r.w}</span>
              </div>
              <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 2 }}>USI {r.u} · {r.s}</div>
              <div style={{ marginTop: 6 }}>
                {r.state === 'pulled'    && <Status kind="approved" label="full record pulled"/>}
                {r.state === 'requested' && <Status kind="pending"  label="awaiting consent"/>}
                {r.state === 'expired'   && <Status kind="rejected" label="consent expired"/>}
              </div>
            </div>
          ))}
        </Card>

        <Card title="History verification" subtitle="cross-school record audit">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
            {[
              ['Marks',       'all 3 years pulled · verified'],
              ['Attendance',  '6 years · 91% lifetime avg'],
              ['Conduct',     '2 commendations · 0 incidents'],
              ['Fees',        'no dues at previous school'],
              ['TC original', 'digital · auto-attached'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: '1px dashed var(--n100)' }}>
                <Icon name="circle-check" size={12} stroke={2.4} style={{ color: 'var(--s-ic)' }}/>
                <span style={{ flex: 1, color: 'var(--n700)' }}>{k}</span>
                <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  </>
);

// -----------------------------------------------------------------
// E38 — System Configuration
// -----------------------------------------------------------------
const ScreenE38Settings = () => {
  const sections = [
    { i: 'calendar', l: 'Academic year', items: [
      ['Active AY',          'AY 2026–27'],
      ['Start',              '01 Apr 2026'],
      ['End',                '31 Mar 2027'],
      ['Terms',              '2 · Apr–Sep · Oct–Mar'],
    ]},
    { i: 'building', l: 'School branding', items: [
      ['Display name',       'Modern Public School'],
      ['Address',            'Sector 14, Vasundhara, Ghaziabad'],
      ['Affiliation no.',    'CBSE 2730032'],
      ['Logo',               'logo-2026.svg · 88 KB'],
      ['Primary token',      '#3D5636 · used in artifacts'],
    ]},
    { i: 'users', l: 'Roles & permissions', items: [
      ['Roles defined',      '8 · Principal · HoD · Teacher · Class Teacher · Admin · Accountant · Counselor · IT'],
      ['Permission matrix',  '8 roles × 14 modules × 4 actions'],
      ['Custom roles',       'Counselor · Sports head'],
    ]},
    { i: 'bell', l: 'Notification rules', items: [
      ['Attendance alert',  'absent without leave → SMS + Push at 8:30am'],
      ['Marks lock',         '14 day window · post-final-exam · Principal only'],
      ['Fee reminders',     'D-7 / D-1 / D+3 / D+7 · auto'],
      ['Tier-1 override',    'urgent broadcasts bypass DND'],
    ]},
  ];

  return (
    <>
      <FilterBar
        filters={['System configuration']}
        stats="last edited by Ms. Iyer · 22 May 2026 · 14:08"
        right={<Btn kind="primary" icon="check">save changes</Btn>}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        {sections.map((sec, i) => (
          <Card key={i} title={
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Icon name={sec.i} size={14} stroke={1.8} style={{ color: 'var(--brand)' }}/>
              {sec.l}
            </span>
          }>
            {sec.items.map(([k, v], j) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 12, padding: '8px 0', borderBottom: j < sec.items.length - 1 ? '1px dashed var(--n100)' : 'none', fontSize: 12 }}>
                <span style={{ color: 'var(--n500)' }}>{k}</span>
                <span style={{ color: 'var(--n900)', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// AUDIT LOG (System sidebar entry)
// -----------------------------------------------------------------
const ScreenAudit = () => {
  const rows = [
    { ts: '28 May · 8:42', u: 'Ms. Iyer',    m: 'Attendance', a: 'mark · IX-B P2',            d: 'submitted attendance for IX-B period 2', tone: 's' },
    { ts: '28 May · 8:35', u: 'Mr. Rao',     m: 'Marks',      a: 'edit · IX-A Math',          d: 'changed Dev Mehra: 22 → 34',             tone: 'i' },
    { ts: '28 May · 8:30', u: 'system',      m: 'Notif',      a: 'broadcast · 681 recipients',d: 'urgent · school closed tomorrow',         tone: 'd' },
    { ts: '27 May · 16:08',u: 'Ms. Iyer',    m: 'Timetable',  a: 'approve · v3',              d: 'Sciences department · 9 sections',        tone: 's' },
    { ts: '27 May · 14:10',u: 'Mr. Rao',     m: 'Timetable',  a: 'add · extra class',          d: 'Maths revision · X-A · X-B',              tone: 'i' },
    { ts: '27 May · 11:22',u: 'Mr. Khanna',  m: 'Admissions', a: 'verify · doc',               d: 'Riya Saxena · birth certificate',         tone: 's' },
    { ts: '27 May · 10:01',u: 'Mr. Rao',     m: 'Marks',      a: 'submit · IX-A Math',         d: 'HoD review queued',                       tone: 's' },
    { ts: '26 May · 18:50',u: 'Ms. Singh',   m: 'Fees',       a: 'reconcile · UPI',            d: '12 transactions matched',                 tone: 'i' },
    { ts: '26 May · 16:48',u: 'Ms. Iyer',    m: 'Exam',       a: 'reschedule',                 d: 'Maths unit test moved Mon → Wed',         tone: 'w' },
    { ts: '26 May · 14:12',u: 'system',      m: 'System',     a: 'backup',                     d: 'nightly backup ok · 6.4 GB',              tone: 'n' },
    { ts: '26 May · 10:05',u: 'Principal',   m: 'Broadcast',  a: 'send · all parents',         d: 'Annual day rehearsal notice',             tone: 'i' },
  ];

  return (
    <>
      <FilterBar
        filters={['All users', 'All modules', 'Today']}
        stats="11 events · last 24h · live tail"
        right={<>
          <Btn kind="secondary" icon="download">export csv</Btn>
          <Btn kind="ghost" icon="refresh">pause</Btn>
        </>}
      />

      <Card title="Event log · live" subtitle="every CRUD operation across modules">
        <table className="tbl">
          <thead><tr><th>When</th><th>User</th><th>Module</th><th>Action</th><th>Detail</th><th></th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)' }}>{r.ts}</td>
                <td style={{ fontWeight: 600 }}>{r.u}</td>
                <td><Chip kind="n">{r.m}</Chip></td>
                <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: `var(--${r.tone}-tx)`, fontWeight: 600 }}>{r.a}</td>
                <td style={{ color: 'var(--n600)' }}>{r.d}</td>
                <td style={{ textAlign: 'right' }}><Btn kind="ghost" style={{ padding: '2px 7px', fontSize: 11 }}>diff</Btn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
};

// -----------------------------------------------------------------
// Generic stubs for nav entries with no detailed spec — kept honest
// -----------------------------------------------------------------
const ScreenStub = ({ title, sub }) => (
  <Card title={title} subtitle={sub}>
    <div style={{ padding: 40, textAlign: 'center', color: 'var(--n500)' }}>
      <Icon name="inbox" size={32} stroke={1.4} style={{ color: 'var(--n400)' }}/>
      <div style={{ fontFamily: 'var(--f-display)', fontSize: 18, fontWeight: 500, marginTop: 12, color: 'var(--n700)' }}>Empty state</div>
      <div style={{ fontSize: 12, marginTop: 4 }}>This screen mirrors the spec but has no required visual content. Add your first record to populate.</div>
      <Btn kind="primary" icon="plus" style={{ marginTop: 14 }}>create first record</Btn>
    </div>
  </Card>
);

Object.assign(window, {
  ScreenE34Staff, ScreenE35Payroll, ScreenE36Broadcast, ScreenE37Transfer, ScreenE38Settings,
  ScreenAudit, ScreenStub,
});
