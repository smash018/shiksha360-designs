// ERP App — routes (mod, screen) to the right screen component.
// Wires up Cmd+K palette, bell dropdown, sidebar nav.

const SCREEN_MAP = {
  'dashboard.home':         { c: 'ScreenE1Dashboard',     code: 'E1', t: "Good morning, Ms. Iyer.",  sub: "Wed · 28 May 2026 · today's school in one screen", crumb: ['Home','Dashboard'] },

  'admissions.pipeline':    { c: 'ScreenE4Pipeline',      code: 'E4', t: 'Admission pipeline',         sub: 'kanban · 10 stages · drag to advance',           crumb: ['Home','Admissions','Pipeline'] },
  'admissions.applications':{ c: 'ScreenE5Review',        code: 'E5', t: 'Application review',          sub: 'table · slide-out detail · bulk actions',         crumb: ['Home','Admissions','Applications'] },
  'admissions.scheduler':   { c: 'ScreenE6Scheduler',     code: 'E6', t: 'Test & interview scheduler', sub: 'calendar of available slots',                     crumb: ['Home','Admissions','Scheduler'] },
  'admissions.merit':       { c: 'ScreenE7Merit',         code: 'E7', t: 'Merit list & waitlist',       sub: 'ranked · drag waitlist · issue offer',           crumb: ['Home','Admissions','Merit list'] },
  'admissions.onboarding':  { c: 'ScreenE8Onboarding',    code: 'E8', t: 'Seat confirmation & onboarding', sub: 'fees → auto-assign SID + class', crumb: ['Home','Admissions','Onboarding'] },

  'attendance.school':      { c: 'ScreenE9Attendance',    code: 'E9', t: 'Attendance · today',          sub: '93.7% present · drilldown by grade',              crumb: ['Home','Attendance','Today'] },
  'attendance.staff':       { c: 'ScreenE10Staff',        code: 'E10', t: 'Staff attendance & substitution', sub: 'clock-in log + smart sub matcher',    crumb: ['Home','Attendance','Staff'] },
  'attendance.leave':       { c: 'ScreenE11Leave',        code: 'E11', t: 'Leave management',            sub: 'student & staff leave queue',                    crumb: ['Home','Attendance','Leave'] },
  'attendance.reports':     { c: 'ScreenE12Reports',      code: 'E12', t: 'Attendance reports',          sub: 'daily · weekly · monthly · chronic',             crumb: ['Home','Attendance','Reports'] },

  'syllabus.subjects':      { c: 'ScreenE13Subjects',     code: 'E13', t: 'Grade & subject configuration', sub: 'board → grade → subject → sections',   crumb: ['Home','Syllabus','Configuration'] },
  'syllabus.builder':       { c: 'ScreenE14Builder',      code: 'E14', t: 'Syllabus builder',             sub: 'chapter → topic · drag to reorder',              crumb: ['Home','Syllabus','Builder'] },
  'syllabus.calendar':      { c: 'ScreenE15Calendar',     code: 'E15', t: 'Academic calendar',            sub: '12-month grid · terms · holidays · exams',       crumb: ['Home','Syllabus','Calendar'] },
  'syllabus.pacing':        { c: 'ScreenE16Pacing',       code: 'E16', t: 'Pacing plan · Gantt',          sub: 'auto-distributed across working days',           crumb: ['Home','Syllabus','Pacing'] },
  'syllabus.lessons':       { c: 'ScreenE17Lessons',      code: 'E17', t: 'Lesson plan review · HoD',     sub: 'weekly submissions awaiting approval',           crumb: ['Home','Syllabus','Lesson plans'] },
  'syllabus.health':        { c: 'ScreenE18Health',       code: 'E18', t: 'Syllabus health',              sub: 'completion heatmap · subject × class',          crumb: ['Home','Syllabus','Health'] },

  'timetable.setup':        { c: 'ScreenE19Setup',        code: 'E19', t: 'Master data setup',            sub: '6-step wizard · classes, subjects, rooms…',     crumb: ['Home','Timetable','Setup'] },
  'timetable.constraints':  { c: 'ScreenE20Constraints',  code: 'E20', t: 'Constraint configuration',     sub: 'hard · soft · special · teacher prefs',         crumb: ['Home','Timetable','Constraints'] },
  'timetable.generator':    { c: 'ScreenE21Generator',    code: 'E21', t: 'Timetable generator',          sub: 'auto-generate · conflict-aware grid',           crumb: ['Home','Timetable','Generator'] },
  'timetable.approval':     { c: 'ScreenE22Approval',     code: 'E22', t: 'Approval workflow',            sub: 'HoD → Principal → publish',                      crumb: ['Home','Timetable','Approval'] },
  'timetable.disruption':   { c: 'ScreenE23Disruption',   code: 'E23', t: 'Disruption handling',          sub: 'ad-hoc changes · impact preview · audit',       crumb: ['Home','Timetable','Disruption'] },

  'exams.config':           { c: 'ScreenE24ExamConfig',   code: 'E24', t: 'Exam configuration',          sub: 'types · grade bands · assessment patterns',     crumb: ['Home','Exams','Configuration'] },
  'exams.scope':            { c: 'ScreenE25Scope',        code: 'E25', t: 'Syllabus scope mapper',        sub: 'select chapters for this exam',                  crumb: ['Home','Exams','Scope'] },
  'exams.schedule':         { c: 'ScreenE26Schedule',     code: 'E26', t: 'Exam schedule builder',        sub: 'drag-and-drop · conflict-aware',                 crumb: ['Home','Exams','Schedule'] },
  'exams.hall':             { c: 'ScreenE27Hall',         code: 'E27', t: 'Hall tickets & invigilation',  sub: 'generate · distribute · roster',                 crumb: ['Home','Exams','Hall'] },
  'exams.marks':            { c: 'ScreenE28Marks',        code: 'E28', t: 'Marks pipeline',                sub: 'entry → review → lock',                           crumb: ['Home','Exams','Marks'] },
  'exams.reportcard':       { c: 'ScreenE29ReportCard',   code: 'E29', t: 'Report card generator',         sub: 'CBSE template · live preview',                   crumb: ['Home','Exams','Report cards'] },
  'exams.analytics':        { c: 'ScreenE30Analytics',    code: 'E30', t: 'Exam analytics',                sub: 'distribution · subject · trends · at-risk',      crumb: ['Home','Exams','Analytics'] },

  'fees.structure':         { c: 'ScreenE31FeeStructure', code: 'E31', t: 'Fee structure',                  sub: 'grade-wise components · concessions · late fee',crumb: ['Home','Fees','Structure'] },
  'fees.invoices':          { c: 'ScreenE32Invoices',     code: 'E32', t: 'Invoices & payments',            sub: 'ledger · payment tracking · reminders',         crumb: ['Home','Fees','Invoices'] },
  'fees.reports':           { c: 'ScreenE33FinancialReports', code: 'E33', t: 'Financial reports',          sub: 'collection · aging · component breakdown',     crumb: ['Home','Fees','Reports'] },

  'hr.staff':               { c: 'ScreenE34Staff',        code: 'E34', t: 'Staff directory',                sub: 'profiles · qualifications · leave balance',   crumb: ['Home','HR','Staff'] },
  'hr.payroll':             { c: 'ScreenE35Payroll',      code: 'E35', t: 'Payroll',                          sub: 'monthly run · payslips · distribution',         crumb: ['Home','HR','Payroll'] },

  'comm.broadcast':         { c: 'ScreenE36Broadcast',    code: 'E36', t: 'Broadcast manager',              sub: 'compose · audience · channels · history',     crumb: ['Home','Communication','Broadcast'] },

  'transfers.tc':           { c: 'ScreenE37Transfer',     code: 'E37', t: 'TC & transfer',                   sub: 'issue · USI lookup · history verification',    crumb: ['Home','Transfers','TC'] },

  'records.directory':      { c: 'ScreenStub',            code: '—',   t: 'Student records',                  sub: 'central directory of all enrolled students',   crumb: ['Home','Records','Directory'], stubProps: { title: 'Student records', sub: 'consolidated profile · academic + admin + parent' } },

  'reports.index':          { c: 'ScreenStub',            code: '—',   t: 'Reports & analytics',              sub: 'all module reports in one place',                crumb: ['Home','Reports'], stubProps: { title: 'All reports', sub: 'pick a module to drill into' } },

  'settings.system':        { c: 'ScreenE38Settings',     code: 'E38', t: 'System configuration',            sub: 'academic year · branding · roles · notifications', crumb: ['Home','Settings','System'] },

  'audit.log':              { c: 'ScreenAudit',           code: '—',   t: 'Audit log',                          sub: 'every CRUD operation · live tail',                 crumb: ['Home','Audit log'] },
};

const ErpApp = () => {
  const [mod, setMod] = React.useState('dashboard');
  const [screen, setScreen] = React.useState('home');
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [bellOpen, setBellOpen] = React.useState(false);
  const [userMenuOpen, setUserMenuOpen] = React.useState(false);
  const bellBtnRef = React.useRef(null);
  const userBtnRef = React.useRef(null);

  const go = (m, s) => { setMod(m); setScreen(s); window.scrollTo(0, 0); };

  // Cmd+K hotkey
  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const route = `${mod}.${screen}`;
  const entry = SCREEN_MAP[route] || SCREEN_MAP['dashboard.home'];
  const ScreenComp = window[entry.c];
  const modRoute = ROUTES.flatMap(g => g.items).find(i => i.k === mod);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <ErpTopBar
        onCmdK={() => setCmdOpen(true)}
        onBell={() => { setBellOpen(o => !o); setUserMenuOpen(false); }}
        bellOpen={bellOpen}
        onUserMenu={() => { setUserMenuOpen(o => !o); setBellOpen(false); }}
        userMenuOpen={userMenuOpen}
        bellBtnRef={bellBtnRef}
        userBtnRef={userBtnRef}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '224px 1fr', flex: 1, minHeight: 0 }}>
        <ErpSidebar activeMod={mod} onPick={go}/>
        <main style={{ minWidth: 0, background: 'var(--n50)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <ErpPageHeader
            breadcrumb={entry.crumb}
            title={entry.t}
            subtitle={entry.sub ? `${entry.code !== '—' ? entry.code + ' · ' : ''}${entry.sub}` : null}
            actions={null}
          />
          {modRoute && modRoute.screens.length > 1 && (
            <ErpSubnav items={modRoute.screens} active={screen} onPick={s => go(mod, s)}/>
          )}
          <div style={{ flex: 1, padding: '20px 28px 32px', overflow: 'auto' }} className="surface-erp">
            {ScreenComp ? <ScreenComp go={go} {...(entry.stubProps || {})}/> : null}
          </div>
        </main>
      </div>
      <ErpStatusBar/>

      <CmdK open={cmdOpen} onClose={() => setCmdOpen(false)} onJump={go}/>
      <NotifDropdown open={bellOpen} anchorRef={bellBtnRef} onClose={() => setBellOpen(false)} onJump={go}/>
      <UserMenu open={userMenuOpen} anchorRef={userBtnRef} onClose={() => setUserMenuOpen(false)} onJump={go}/>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<ErpApp/>);
