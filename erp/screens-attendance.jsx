// =================================================================
// ATTENDANCE MODULE — E9 School-wide · E10 Staff & Sub · E11 Leave · E12 Reports
// =================================================================

// -----------------------------------------------------------------
// E9 — School-wide Attendance Dashboard
// -----------------------------------------------------------------
const ScreenE9Attendance = () => {
  const grades = [
    { g: 'VI',     sec: ['A','B','C'], present: 118, total: 124, marked: 3, total_sec: 3, chronic: 2 },
    { g: 'VII',    sec: ['A','B','C'], present: 122, total: 130, marked: 3, total_sec: 3, chronic: 1 },
    { g: 'VIII',   sec: ['A','B'],     present:  76, total:  82, marked: 2, total_sec: 2, chronic: 0 },
    { g: 'IX',     sec: ['A','B','C'], present:  92, total:  99, marked: 3, total_sec: 3, chronic: 3 },
    { g: 'X',      sec: ['A','B'],     present:  76, total:  82, marked: 2, total_sec: 2, chronic: 2 },
    { g: 'XI Sci', sec: ['A','B'],     present:  62, total:  68, marked: 1, total_sec: 2, chronic: 1 },
    { g: 'XI Com', sec: ['A'],         present:  28, total:  30, marked: 0, total_sec: 1, chronic: 1 },
    { g: 'XII Sci',sec: ['A','B'],     present:  64, total:  66, marked: 2, total_sec: 2, chronic: 0 },
  ];
  const chronic = [
    { n: 'Aryan Kapoor',  c: 'X-A',     pct: 62, days: 14, trend: 'down' },
    { n: 'Diya Nair',     c: 'IX-B',    pct: 71, days: 11, trend: 'down' },
    { n: 'Vivaan Sethi',  c: 'XI-Hum',  pct: 64, days: 18, trend: 'down' },
    { n: 'Aditi Bhatt',   c: 'X-B',     pct: 68, days: 13, trend: 'down' },
    { n: 'Saanvi Singh',  c: 'IX-B',    pct: 73, days: 9,  trend: 'down' },
    { n: 'Pooja Mathur',  c: 'XI-Sci',  pct: 74, days: 7,  trend: 'flat' },
  ];

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="STUDENTS PRESENT" big="638" unit="/ 681" delta="93.7% · +1.2 vs yest" deltaKind="s"/>
        <Metric eyebrow="ABSENT · UNSCHEDULED" big="11" unit="" delta="3 escalated" deltaKind="d" icon="alert-triangle"/>
        <Metric eyebrow="LATE ARRIVALS" big="6" unit="" delta="after 7:45am" deltaKind="w" icon="clock"/>
        <Metric eyebrow="UNMARKED CLASSES" big="3" unit="/ 18" delta="XI-Com · XI-Sci-B" deltaKind="w" icon="hourglass"/>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="By grade · today" subtitle="drill into any row · marked status reflects period 1">
          <table className="tbl" style={{ marginTop: -8 }}>
            <thead>
              <tr>
                <th>Grade</th>
                <th>Sections</th>
                <th style={{ textAlign: 'right' }}>Present / Total</th>
                <th style={{ textAlign: 'right' }}>%</th>
                <th>Marked</th>
                <th>Chronic</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {grades.map(g => {
                const pct = (g.present / g.total) * 100;
                const tone = pct >= 92 ? 's' : pct >= 85 ? 'w' : 'd';
                const fullyMarked = g.marked === g.total_sec;
                return (
                  <tr key={g.g}>
                    <td style={{ fontWeight: 600, color: 'var(--n900)' }}>{g.g}</td>
                    <td style={{ color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{g.sec.join(' · ')}</td>
                    <td style={{ textAlign: 'right', fontFamily: 'var(--f-mono)', fontWeight: 600 }}>{g.present}<span style={{ color: 'var(--n400)' }}>/{g.total}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <span className={`badge badge-${tone}`} style={{ fontFamily: 'var(--f-mono)' }}>{pct.toFixed(1)}%</span>
                    </td>
                    <td>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <div style={{ position: 'relative', width: 60, height: 4, background: 'var(--n100)', borderRadius: 2 }}>
                          <div style={{ position: 'absolute', height: '100%', width: `${(g.marked/g.total_sec)*100}%`, background: fullyMarked ? 'var(--s-ic)' : 'var(--w-ic)', borderRadius: 2 }}/>
                        </div>
                        <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n600)' }}>{g.marked}/{g.total_sec}</span>
                      </div>
                    </td>
                    <td>
                      {g.chronic > 0 ? <Status kind="absent" label={`${g.chronic} students`} size={10}/> : <span style={{ color: 'var(--n400)', fontSize: 11 }}>—</span>}
                    </td>
                    <td style={{ textAlign: 'right' }}><Icon name="chevron-right" size={13} style={{ color: 'var(--n400)' }}/></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        <Card title="Chronic absentees" subtitle="below 75% this term" action="trigger remedial →">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {chronic.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: i < 2 ? 'var(--d-bg)' : 'var(--n50)', borderRadius: 2, border: `0.5px solid ${i < 2 ? 'var(--d-bd)' : 'var(--n200)'}` }}>
                <Avatar initials={s.n.split(' ').map(w => w[0]).join('')} size={28} tone={i < 2 ? 'd' : 'n'}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--n900)' }}>{s.n}</div>
                  <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{s.c} · {s.days}d absent · 30d</div>
                </div>
                <div style={{ fontFamily: 'var(--f-mono)', fontSize: 14, fontWeight: 600, color: s.pct < 70 ? 'var(--d-tx)' : 'var(--w-tx)' }}>{s.pct}%</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
};

// -----------------------------------------------------------------
// E10 — Staff Attendance + Substitution Manager
// -----------------------------------------------------------------
const ScreenE10Staff = () => {
  const staff = [
    { n: 'Ms. Iyer',         d: 'Physics',     in: '7:38am', state: 'in',     note: null },
    { n: 'Mr. Rao',          d: 'Mathematics', in: '7:42am', state: 'in',     note: null },
    { n: 'Mrs. D\u2019Souza',d: 'English',     in: null,     state: 'leave',  note: 'sick · 2 days · approved' },
    { n: 'Mr. Kapoor',       d: 'Chemistry',   in: '7:55am', state: 'late',   note: '10 min late' },
    { n: 'Ms. Banerjee',     d: 'Hindi',       in: '7:30am', state: 'in',     note: null },
    { n: 'Mr. Verma',        d: 'Social',      in: null,     state: 'absent', note: 'no leave filed' },
    { n: 'Ms. Pillai',       d: 'Biology',     in: '7:36am', state: 'in',     note: null },
    { n: 'Mr. Khanna',       d: 'P.E.',        in: '7:48am', state: 'in',     note: null },
  ];
  const subs = [
    { p: 'P2', c: 'IX-A · English',   abs: 'Mrs. D\u2019Souza', sub: 'Ms. Pillai',  match: 92, st: 'confirmed' },
    { p: 'P3', c: 'X-B · Social',     abs: 'Mr. Verma',         sub: 'Mr. Rao',     match: 65, st: 'pending' },
    { p: 'P4', c: 'XI-Com · English', abs: 'Mrs. D\u2019Souza', sub: '— pick —',    match: 0,  st: 'open' },
    { p: 'P5', c: 'VII-B · Social',   abs: 'Mr. Verma',         sub: 'Ms. Banerjee',match: 78, st: 'assigned' },
    { p: 'P6', c: 'IX-A · English',   abs: 'Mrs. D\u2019Souza', sub: 'Ms. Pillai',  match: 92, st: 'declined' },
  ];

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="STAFF IN" big="38" unit="/ 42" delta="all teaching staff" deltaKind="s"/>
        <Metric eyebrow="ON LEAVE" big="2" unit="" delta="1 sick · 1 personal" deltaKind="i" icon="paperclip"/>
        <Metric eyebrow="UNSCHEDULED" big="1" unit="" delta="no leave filed" deltaKind="d" icon="alert-triangle"/>
        <Metric eyebrow="PERIODS UNCOVERED" big="2" unit="/ 18" delta="P4 XI-Com · P3 X-B" deltaKind="w" icon="hourglass"/>
      </div>

      <Card title="Staff clock-in log" subtitle="today · auto-flags affected periods">
        <table className="tbl">
          <thead>
            <tr>
              <th>Staff</th>
              <th>Dept / Subject</th>
              <th>Clock in</th>
              <th>Status</th>
              <th>Note</th>
              <th>Affected periods</th>
              <th style={{ textAlign: 'right' }}></th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s, i) => {
              const stateMap = { in: ['approved', 'clocked in'], late: ['late', 'late'], leave: ['locked', 'on leave'], absent: ['absent', 'no-show'] };
              const issue = s.state === 'absent' || s.state === 'leave';
              return (
                <tr key={i} style={{ background: s.state === 'absent' ? 'var(--d-bg)' : 'transparent' }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Avatar initials={s.n.split(' ').map(w => w[0].replace(/[^A-Z]/i,'')).filter(Boolean).slice(0,2).join('')} size={24}/>
                      <span style={{ fontWeight: 600 }}>{s.n}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--n600)' }}>{s.d}</td>
                  <td style={{ fontFamily: 'var(--f-mono)', color: s.in ? 'var(--n900)' : 'var(--n400)' }}>{s.in || '—'}</td>
                  <td><Status kind={stateMap[s.state][0]} label={stateMap[s.state][1]}/></td>
                  <td style={{ color: 'var(--n500)', fontSize: 11 }}>{s.note || '—'}</td>
                  <td>{issue ? <Chip kind="w" icon="clock">3 periods</Chip> : <span style={{ color: 'var(--n400)' }}>—</span>}</td>
                  <td style={{ textAlign: 'right' }}>{issue && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>assign sub →</Btn>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card title="Substitution manager · today" subtitle="auto-suggested by subject match + free period · 1-click assign + notify" style={{ marginTop: 12 }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Period</th>
              <th>Class · Subject</th>
              <th>Absent</th>
              <th>Suggested substitute</th>
              <th>Match</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}></th>
            </tr>
          </thead>
          <tbody>
            {subs.map((r, i) => (
              <tr key={i}>
                <td><span style={{ fontFamily: 'var(--f-mono)', fontWeight: 600, fontSize: 11, background: 'var(--n900)', color: 'var(--n0)', padding: '1px 6px', borderRadius: 2 }}>{r.p}</span></td>
                <td style={{ fontWeight: 600 }}>{r.c}</td>
                <td style={{ color: 'var(--n600)' }}>{r.abs}</td>
                <td>{r.match > 0 ? r.sub : <span style={{ color: 'var(--n400)' }}>{r.sub}</span>}</td>
                <td>
                  {r.match > 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div className="bar-track" style={{ width: 50, height: 4 }}>
                        <div className="bar-fill" style={{ width: `${r.match}%`, background: r.match >= 80 ? 'var(--s-ic)' : 'var(--w-ic)' }}/>
                      </div>
                      <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, color: r.match >= 80 ? 'var(--s-tx)' : 'var(--w-tx)' }}>{r.match}%</span>
                    </div>
                  ) : <span style={{ color: 'var(--n400)' }}>—</span>}
                </td>
                <td>
                  {r.st === 'confirmed' && <Status kind="approved" label="confirmed"/>}
                  {r.st === 'assigned'  && <Status kind="pending" label="assigned"/>}
                  {r.st === 'pending'   && <Status kind="pending" label="awaiting"/>}
                  {r.st === 'open'      && <Status kind="absent"  label="uncovered"/>}
                  {r.st === 'declined'  && <Status kind="rejected" label="declined · re-pick"/>}
                </td>
                <td style={{ textAlign: 'right' }}>
                  {r.st === 'open' && <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>auto-assign</Btn>}
                  {r.st === 'pending' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>nudge</Btn>}
                  {r.st === 'declined' && <Btn kind="secondary" style={{ padding: '3px 8px', fontSize: 11 }}>re-assign</Btn>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
};

// -----------------------------------------------------------------
// E11 — Leave Management
// -----------------------------------------------------------------
const ScreenE11Leave = () => {
  const [tab, setTab] = React.useState('students');
  const student = [
    { id: 'L-2618', n: 'Rohan Joshi',     c: 'IX-B',  dt: '13–15 May', type: 'planned',  reason: 'family wedding',       status: 'pending', rev: 'Ms. Iyer' },
    { id: 'L-2619', n: 'Ananya Krishnan', c: 'IX-B',  dt: '21–23 May', type: 'sick',     reason: 'minor surgery',        status: 'pending', rev: 'Ms. Iyer', attach: 'med_cert.pdf' },
    { id: 'L-2612', n: 'Pooja Mathur',    c: 'XI-Sci',dt: '12 May',    type: 'personal', reason: 'family function',      status: 'approved', rev: 'Ms. Iyer' },
    { id: 'L-2603', n: 'Kabir Patel',     c: 'IX-B',  dt: '09 May',    type: 'sick',     reason: 'stomach flu',          status: 'rejected', rev: 'Ms. Iyer' },
    { id: 'L-2620', n: 'Saanvi Singh',    c: 'IX-B',  dt: '14–16 May', type: 'sick',     reason: 'viral fever',          status: 'pending', rev: 'Ms. Iyer' },
  ];
  const staff = [
    { id: 'SL-118', n: 'Mr. Khanna',         d: 'P.E.',        dt: '16 May',    type: 'personal',reason: 'medical appt',  status: 'pending', impact: '4 periods',  rev: 'Principal' },
    { id: 'SL-117', n: 'Mrs. D\u2019Souza', d: 'English',     dt: '12–13 May', type: 'sick',    reason: 'viral fever',   status: 'approved', impact: '8 periods · subs assigned', rev: 'Principal' },
    { id: 'SL-116', n: 'Mr. Rao',            d: 'Mathematics', dt: '06 May',    type: 'casual',  reason: 'family',        status: 'approved', impact: '4 periods · subs done',     rev: 'Principal' },
  ];
  const rows = tab === 'students' ? student : staff;

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
        <Metric eyebrow="PENDING APPROVAL" big="4" unit="" delta="3 student · 1 staff" deltaKind="w" icon="clock"/>
        <Metric eyebrow="APPROVED THIS MONTH" big="32" unit="" delta="83% approval rate" deltaKind="s"/>
        <Metric eyebrow="ESCALATED" big="1" unit="" delta="Saanvi Singh · 3rd this term" deltaKind="d" icon="flag"/>
        <Metric eyebrow="TIMETABLE GAPS" big="2" unit="" delta="from approved staff leave" deltaKind="w" icon="alert-triangle"/>
      </div>

      <div style={{ background: 'var(--n0)', border: '1px solid var(--n200)', borderRadius: 2 }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--n200)', padding: '0 14px' }}>
          {[
            { k: 'students', l: `Student leaves (${student.length})` },
            { k: 'staff',    l: `Staff leaves (${staff.length})` },
          ].map(t => {
            const on = t.k === tab;
            return (
              <div key={t.k} onClick={() => setTab(t.k)} style={{
                padding: '12px 16px', cursor: 'pointer',
                fontSize: 12, fontWeight: on ? 600 : 500,
                color: on ? 'var(--brand-tx)' : 'var(--n500)',
                borderBottom: on ? '2px solid var(--brand)' : '2px solid transparent', marginBottom: -1,
              }}>{t.l}</div>
            );
          })}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Chip kind="n">Pending</Chip>
            <Chip kind="n">This month</Chip>
          </div>
        </div>

        <table className="tbl">
          <thead>
            <tr>
              <th>ID</th>
              <th>{tab === 'students' ? 'Student / Class' : 'Staff / Dept'}</th>
              <th>Dates</th>
              <th>Type</th>
              <th>Reason</th>
              {tab === 'staff' && <th>Timetable impact</th>}
              <th>Status</th>
              <th>Reviewer</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} style={{ background: r.status === 'pending' ? 'var(--w-bg)' : 'transparent' }}>
                <td style={{ fontFamily: 'var(--f-mono)', fontSize: 11, color: 'var(--n500)', fontWeight: 600 }}>{r.id}</td>
                <td>
                  <div style={{ fontWeight: 600 }}>{r.n}</div>
                  <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{tab === 'students' ? r.c : r.d}</div>
                </td>
                <td style={{ fontFamily: 'var(--f-mono)' }}>{r.dt}</td>
                <td><Chip kind="n">{r.type}</Chip></td>
                <td style={{ color: 'var(--n600)' }}>
                  {r.reason}
                  {r.attach && <div style={{ fontSize: 10, color: 'var(--brand-tx)', marginTop: 2, display: 'inline-flex', alignItems: 'center', gap: 3 }}><Icon name="paperclip" size={10}/> {r.attach}</div>}
                </td>
                {tab === 'staff' && <td style={{ color: 'var(--n600)', fontSize: 11 }}>{r.impact}</td>}
                <td>
                  {r.status === 'pending'  && <Status kind="pending"  label="pending"/>}
                  {r.status === 'approved' && <Status kind="approved" label="approved"/>}
                  {r.status === 'rejected' && <Status kind="rejected" label="rejected"/>}
                </td>
                <td style={{ color: 'var(--n500)', fontSize: 11 }}>{r.rev}</td>
                <td style={{ textAlign: 'right' }}>
                  {r.status === 'pending' && (
                    <div style={{ display: 'inline-flex', gap: 4 }}>
                      <Btn kind="primary" style={{ padding: '3px 8px', fontSize: 11 }}>approve</Btn>
                      <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>reject</Btn>
                      <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}><Icon name="flag" size={11}/></Btn>
                    </div>
                  )}
                  {r.status !== 'pending' && <Btn kind="ghost" style={{ padding: '3px 8px', fontSize: 11 }}>audit trail</Btn>}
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
// E12 — Attendance Reports
// -----------------------------------------------------------------
const ScreenE12Reports = () => {
  const [reportType, setReportType] = React.useState('daily');
  const dailyData = [94, 96, 93, 95, 97, 91, 94, 96, 95, 93, 96, 97, 95, 92, 94, 95, 96, 93, 94, 95];
  // Heatmap: 8 classes × 14 days
  const classes = ['VI-A','VI-B','VII-A','VII-B','VIII-A','IX-A','IX-B','X-A'];

  return (
    <>
      <FilterBar
        filters={['Term 1 · Apr–Sep', 'All grades', 'Last 30 days', 'CBSE format']}
        stats="30-day rolling · last refresh 8:42am"
        right={<>
          <Btn kind="secondary" icon="refresh">refresh</Btn>
          <Btn kind="secondary" icon="download">export csv</Btn>
          <Btn kind="primary" icon="download">export pdf · CBSE</Btn>
        </>}
      />

      {/* Report type selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 14 }}>
        {[
          { k: 'daily',   l: 'Daily summary',     d: '20-day bar chart',     i: 'list' },
          { k: 'weekly',  l: 'Weekly trend',      d: 'class × day heatmap',  i: 'calendar' },
          { k: 'monthly', l: 'Monthly aggregate', d: 'grade-wise rollup',    i: 'pie' },
          { k: 'chronic', l: 'Chronic absentees', d: 'below threshold',      i: 'alert-triangle' },
        ].map(t => {
          const on = t.k === reportType;
          return (
            <div key={t.k} onClick={() => setReportType(t.k)} style={{
              padding: 12, background: on ? 'var(--brand-lt)' : 'var(--n0)',
              border: `1px solid ${on ? 'var(--brand)' : 'var(--n200)'}`,
              borderRadius: 2, cursor: 'pointer',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Icon name={t.i} size={14} stroke={1.8} style={{ color: on ? 'var(--brand)' : 'var(--n500)' }}/>
                <span style={{ fontSize: 12, fontWeight: 600, color: on ? 'var(--brand-tx)' : 'var(--n900)' }}>{t.l}</span>
              </div>
              <div style={{ fontSize: 10, color: 'var(--n500)', fontFamily: 'var(--f-mono)', marginTop: 4 }}>{t.d}</div>
            </div>
          );
        })}
      </div>

      {/* Main viz */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
        <Card title="Daily attendance · last 20 school days" subtitle="school-wide % · ↓ below 90% threshold highlighted">
          <svg viewBox="0 0 700 220" width="100%" height="220">
            <line x1="0" x2="700" y1="60" y2="60" stroke="var(--s-bd)" strokeDasharray="3 3"/>
            <text x="6" y="56" fontSize="9" fill="var(--s-tx)" fontFamily="var(--f-mono)">95% target</text>
            <line x1="0" x2="700" y1="120" y2="120" stroke="var(--w-bd)" strokeDasharray="3 3"/>
            <text x="6" y="116" fontSize="9" fill="var(--w-tx)" fontFamily="var(--f-mono)">90% threshold</text>
            {dailyData.map((v, i) => {
              const bw = 700 / dailyData.length;
              const h = (v / 100) * 200;
              const tone = v >= 95 ? 'var(--brand)' : v >= 90 ? 'var(--w-ic)' : 'var(--d-ic)';
              return (
                <g key={i}>
                  <rect x={i * bw + 4} y={200 - h + 6} width={bw - 8} height={h} fill={tone}/>
                  <text x={i * bw + bw / 2} y={216} fontSize="9" textAnchor="middle" fill="var(--n500)" fontFamily="var(--f-mono)">{i + 9}</text>
                </g>
              );
            })}
          </svg>
        </Card>

        <Card title="Period-wise drop-off" subtitle="when do students disappear">
          {[
            { p: 'P1 · Assembly', v: 96 },
            { p: 'P2 · Period 2', v: 95 },
            { p: 'P3 · Period 3', v: 94 },
            { p: 'P4 · Period 4', v: 92 },
            { p: 'P5 · Period 5', v: 89 },
            { p: 'P6 · Period 6', v: 85 },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: i < 5 ? '1px dashed var(--n100)' : 'none' }}>
              <span style={{ fontSize: 11, color: 'var(--n700)', width: 100, fontWeight: 500 }}>{r.p}</span>
              <div className="bar-track" style={{ flex: 1, height: 5 }}>
                <div className="bar-fill" style={{ width: `${r.v}%`, background: r.v >= 92 ? 'var(--brand)' : r.v >= 88 ? 'var(--w-ic)' : 'var(--d-ic)' }}/>
              </div>
              <span style={{ fontFamily: 'var(--f-mono)', fontSize: 11, fontWeight: 600, width: 40, textAlign: 'right' }}>{r.v}%</span>
            </div>
          ))}
        </Card>
      </div>

      <Card title="Class × day heatmap" subtitle="14-day rolling · attendance % per class per day" style={{ marginTop: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(14, 1fr)', gap: 3 }}>
          <div></div>
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} style={{ textAlign: 'center', fontSize: 9, color: 'var(--n500)', fontFamily: 'var(--f-mono)' }}>{i + 9}</div>
          ))}
          {classes.map(c => (
            <React.Fragment key={c}>
              <div style={{ fontSize: 11, color: 'var(--n700)', fontWeight: 600, textAlign: 'right' }}>{c}</div>
              {Array.from({ length: 14 }).map((_, i) => {
                const seed = (c.length * 7 + i * 11) % 30;
                const v = 100 - seed;
                const color = v >= 95 ? 'var(--brand)' : v >= 90 ? '#7B9D74' : v >= 85 ? '#B5C9B0' : v >= 80 ? 'var(--w-bd)' : v >= 75 ? 'var(--w-ic)' : 'var(--d-ic)';
                return <div key={i} style={{ height: 22, background: color, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--f-mono)', fontSize: 9, color: v >= 85 ? 'var(--n0)' : 'var(--n900)', fontWeight: 600 }}>{v}</div>;
              })}
            </React.Fragment>
          ))}
        </div>
      </Card>
    </>
  );
};

Object.assign(window, { ScreenE9Attendance, ScreenE10Staff, ScreenE11Leave, ScreenE12Reports });
