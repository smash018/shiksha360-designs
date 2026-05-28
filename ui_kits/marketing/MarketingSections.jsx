// Hero, Persona Scroll Sequence, and supporting sections for the Shiksha360 marketing site.

const MarketingTopNav = () => {
  const [open, setOpen] = React.useState(false);
  return (
  <header className="m-top">
    <div className="m-top-inner">
      <BrandLockup />
      <nav className="m-links">
        <a>platform</a>
        <a>for schools</a>
        <a>for families</a>
        <a>pricing</a>
        <a>stories</a>
      </nav>
      <div className="m-top-actions">
        <a className="m-link-quiet">sign in</a>
        <button className="btn btn-primary btn-sm">book a demo</button>
      </div>
      <button className="m-burger" aria-label="menu" onClick={() => setOpen(v => !v)}>
        <Icon name={open ? 'check' : 'menu'} size={20}/>
      </button>
    </div>
    {open && (
      <div className="m-mobile-menu">
        <a>platform</a>
        <a>for schools</a>
        <a>for families</a>
        <a>pricing</a>
        <a>stories</a>
        <div className="m-mobile-menu-actions">
          <a className="m-link-quiet">sign in</a>
          <button className="btn btn-primary btn-sm">book a demo</button>
        </div>
      </div>
    )}
  </header>
  );
};

const Hero = () => (
  <div className="m-hero-wrap">
  <section className="m-hero">
    <div className="m-hero-inner">
      <div className="eyebrow">one window, three perspectives</div>
      <h1 className="m-hero-h">A calmer way to run a school day.</h1>
      <p className="m-hero-sub">
        Shiksha360 brings students, parents, and staff into a single, quiet workspace —
        where the day's important things show up at the right time for the right person.
      </p>
      <div className="m-hero-cta">
        <button className="btn btn-primary btn-lg">request a walkthrough <Icon name="arrow-right" size={16}/></button>
        <button className="btn btn-ghost btn-lg">watch the 90-second tour</button>
      </div>
      <div className="m-hero-trust">
        <div className="t-micro">trusted by 240+ schools across India</div>
        <div className="m-trust-row">
          {['Greenfield', 'St. Joseph\'s', 'Vidya Mandir', 'Springdales', 'DPS North'].map(s =>
            <span key={s} className="m-trust-school">{s}</span>
          )}
        </div>
      </div>
    </div>
    <div className="m-hero-art">
      <SchoolDayPreview />
    </div>
  </section>
  </div>
);

// Compact "preview" graphic — three stacked cards representing the same day from each angle.
const SchoolDayPreview = () => (
  <div className="m-preview-stack">
    <div className="m-preview-card s1 m-pay-card">
      <div className="m-pay-head">
        <div>
          <div className="m-pc-tag">parent · quick pay</div>
          <div className="m-pay-school">Greenfield International · Aanya S.</div>
        </div>
        <div className="m-pay-secure"><Icon name="shield-check" size={11}/> secured</div>
      </div>
      <div className="m-pay-amount-row">
        <div>
          <div className="m-pay-amount">₹12,400</div>
          <div className="m-pay-sub">Term II tuition · due Fri 17 May</div>
        </div>
        <button className="m-pay-cta">pay <Icon name="arrow-right" size={11}/></button>
      </div>
      <div className="m-pay-methods">
        <div className="m-pay-method active"><Icon name="qr-code" size={14}/><span>UPI</span></div>
        <div className="m-pay-method"><Icon name="credit-card" size={14}/><span>Card</span></div>
        <div className="m-pay-method"><Icon name="building" size={14}/><span>Bank</span></div>
        <div className="m-pay-method m-pay-more">+ 3</div>
      </div>
    </div>
    <div className="m-preview-card s2">
      <div className="m-pc-tag">parent · Mr. Sharma</div>
      <div className="m-pc-h">Aanya's week so far</div>
      <div className="m-pc-row">
        <span className="m-pc-stat">82% attendance</span>
        <span className="m-pc-stat">3 graded items</span>
      </div>
    </div>
    <div className="m-preview-card s3">
      <div className="m-pc-tag">teacher · Ms. Iyer</div>
      <div className="m-pc-h">Class IX-B · Period 3</div>
      <div className="m-pc-row">
        <span className="m-pc-stat">28 / 32 present</span>
        <span className="m-pc-stat">5 to grade</span>
      </div>
    </div>
  </div>
);

// The 360° scroll sequence — three frames cross-fade as you scroll.
const PERSONAS = [
  {
    key: 'student',
    label: 'student',
    surface: '#fafaf7',
    icon: 'graduation-cap',
    eyebrow: '01 · student view',
    title: 'today, told from a 14-year-old\'s point of view.',
    body: 'A schedule that feels like a calm to-do list. Homework grouped by urgency. A quiet nudge 20 minutes before Physics. No notification spam, no infinite feed.',
    bullets: ['next-class card with prep notes', 'homework triaged by due date', 'milestone tracker for the term'],
    illustration: '../../assets/illustrations/persona-student.svg',
  },
  {
    key: 'parent',
    label: 'parent',
    surface: '#f7f8fa',
    icon: 'heart-handshake',
    eyebrow: '02 · parent view',
    title: 'a weekly window, not a daily firehose.',
    body: 'Attendance, progress, and fees in one calm scroll. Direct, threaded messages with each teacher. Pay this term\'s fees without leaving the app — every receipt archived.',
    bullets: ['this-week progress digest', 'one thread per teacher', 'fee timeline + UPI checkout'],
    illustration: '../../assets/illustrations/persona-parent.svg',
  },
  {
    key: 'staff',
    label: 'staff',
    surface: '#f6f5f0',
    icon: 'clipboard-list',
    eyebrow: '03 · staff view',
    title: 'the grading matrix and the attendance grid — together.',
    body: 'Period-by-period attendance in a single tap-grid. Grades enter once and flow to report cards, parent dashboards, and term archives. Workflows that follow the school\'s actual handbook.',
    bullets: ['tap-grid attendance · keyboard-first grading', 'auto-routed leave & circular workflows', 'term-end report generation in one pass'],
    illustration: '../../assets/illustrations/persona-staff.svg',
  },
];

const PERSONA_SUB = {
  student: ['schedule', 'homework', 'grades', 'milestones'],
  parent: ['progress', 'attendance', 'fees', 'messages'],
  staff: ['attendance', 'grading', 'workflows', 'reports'],
};

const PersonaScroll = () => {
  const [active, setActive] = React.useState(0);
  const sectionRef = React.useRef(null);

  React.useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const idx = Math.min(PERSONAS.length - 1, Math.floor(p * PERSONAS.length));
      setActive(idx);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const p = PERSONAS[active];
  return (
    <section className="m-scroll-sec" ref={sectionRef} style={{ height: '300vh' }}>
      <div className="m-scroll-stage" style={{ backgroundColor: p.surface }}>
        <div className="m-scroll-inner">
          {/* Persona nav above the frame */}
          <div className="m-persona-nav">
            <div className="eyebrow">{p.eyebrow}</div>
            <div className="m-scroll-progress">
              {PERSONAS.map((q, i) => (
                <div key={q.key}
                  className={`m-scroll-step ${i === active ? 'active' : ''}`}
                  onClick={() => {
                    setActive(i);
                    const r = sectionRef.current.getBoundingClientRect();
                    window.scrollTo({ top: window.scrollY + r.top + (sectionRef.current.offsetHeight / PERSONAS.length) * i + 1, behavior: 'smooth' });
                  }}>
                  <Icon name={q.icon} size={12}/>
                  <span>{q.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* The bordered frame with corner ticks */}
          <div className="m-frame">
            <span className="m-corner tl"/><span className="m-corner tr"/>
            <span className="m-corner bl"/><span className="m-corner br"/>

            <div className="m-frame-body">
              {/* Left: text panel */}
              <div className="m-panel m-panel-text">
                <div className="m-panel-eyebrow"><span style={{ color: 'var(--accent-ink)' }}>{p.label} view</span></div>
                <h2 className="m-frame-h">{p.title}</h2>
                <p className="m-frame-body-text">{p.body}</p>
                <ul className="m-frame-bullets">
                  {p.bullets.map(b => <li key={b}><span className="dash"/> <span>{b}</span></li>)}
                </ul>
                <a className="m-frame-cta" href={`../${p.key}/index.html`}>
                  open {p.label} dashboard <Icon name="arrow-right" size={14}/>
                </a>
              </div>

              {/* Middle: animated illustration */}
              <div className="m-panel m-panel-art">
                <PersonaAnimation persona={p.key}/>
              </div>

              {/* Right: secondary visualization */}
              <div className="m-panel m-panel-side">
                <PersonaSidePanel persona={p.key}/>
              </div>
            </div>

            {/* Bottom strip: sub-feature labels */}
            <div className="m-frame-foot">
              {PERSONA_SUB[p.key].map((s, i) => (
                <div key={s} className="m-frame-foot-cell">{s}</div>
              ))}
              <div className="m-frame-foot-arrow"><Icon name="arrow-down" size={18}/></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ---- Per-persona central animations (SVG + CSS keyframes) ----
const PersonaAnimation = ({ persona }) => {
  if (persona === 'student') return <StudentAnim/>;
  if (persona === 'parent')  return <ParentAnim/>;
  return <StaffAnim/>;
};

// Student: a "day arc" of 7 periods on a curved path; current period pulses.
const StudentAnim = () => (
  <svg viewBox="0 0 480 340" className="m-anim m-anim-student" xmlns="http://www.w3.org/2000/svg">
    {/* concentric dashed arcs — calendar wheel */}
    <circle cx="240" cy="200" r="140" fill="none" stroke="rgba(26,26,29,0.08)" strokeWidth="1" strokeDasharray="3 5"/>
    <circle cx="240" cy="200" r="100" fill="none" stroke="rgba(26,26,29,0.08)" strokeWidth="1" strokeDasharray="3 5"/>
    <circle cx="240" cy="200" r="60" fill="none" stroke="rgba(26,26,29,0.08)" strokeWidth="1" strokeDasharray="3 5"/>
    {/* horizontal day timeline */}
    <line x1="60" y1="200" x2="420" y2="200" stroke="rgba(26,26,29,0.15)" strokeWidth="1"/>
    {/* tick marks */}
    {Array.from({length:7}, (_, i) => 60 + i*60).map((x, i) => (
      <line key={i} x1={x} y1="195" x2={x} y2="205" stroke="rgba(26,26,29,0.25)" strokeWidth="1"/>
    ))}
    {/* period nodes — current pulses */}
    {Array.from({length:7}, (_, i) => {
      const x = 60 + i*60;
      const isNow = i === 1;
      const isDone = i === 0;
      return (
        <g key={i}>
          {isNow && <circle cx={x} cy="200" r="14" className="pulse" fill="none" stroke="var(--accent-ink)" strokeWidth="1.5"/>}
          <circle cx={x} cy="200" r="6"
            fill={isNow ? 'var(--accent-ink)' : isDone ? 'rgba(26,26,29,0.25)' : '#1a1a1d'}/>
          <text x={x} y="232" textAnchor="middle" fontSize="9" fontFamily="Inter" fill="rgba(26,26,29,0.5)"
            letterSpacing="0.06em">{['7:45','8:30','9:20','10:10','11:30','12:20','1:10'][i]}</text>
          <text x={x} y="246" textAnchor="middle" fontSize="10" fontFamily="Plus Jakarta Sans" fontWeight="600"
            fill={isNow ? 'var(--accent-ink)' : 'rgba(26,26,29,0.7)'} letterSpacing="-0.01em">
            {['asm','phy','math','hin','soc','cs','art'][i]}
          </text>
        </g>
      );
    })}
    {/* small "now" label */}
    <g transform="translate(120 160)">
      <rect width="40" height="18" rx="2" fill="var(--accent-ink)"/>
      <text x="20" y="13" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="Plus Jakarta Sans" fill="#fff" letterSpacing="0.08em">NOW</text>
      <line x1="20" y1="22" x2="20" y2="36" stroke="var(--accent-ink)" strokeWidth="1.5"/>
    </g>
    {/* corner alpha labels */}
    <text x="20" y="32" fontSize="10" fontFamily="Plus Jakarta Sans" fontWeight="700" letterSpacing="0.12em" fill="rgba(26,26,29,0.4)">α</text>
    <text x="450" y="32" fontSize="10" fontFamily="Plus Jakarta Sans" fontWeight="700" letterSpacing="0.12em" fill="rgba(26,26,29,0.4)">π</text>
    <text x="20" y="318" fontSize="9" fontFamily="Inter" letterSpacing="0.12em" fill="rgba(26,26,29,0.35)">MONDAY · 12 MAY</text>
  </svg>
);

// Parent: animated bar chart — weekly progress metrics
const ParentAnim = () => (
  <svg viewBox="0 0 480 340" className="m-anim m-anim-parent" xmlns="http://www.w3.org/2000/svg">
    {/* dashed baseline grid */}
    {[80,140,200,260].map((y, i) => (
      <line key={i} x1="40" y1={y} x2="440" y2={y} stroke="rgba(26,26,29,0.08)" strokeWidth="1" strokeDasharray="3 5"/>
    ))}
    <line x1="40" y1="280" x2="440" y2="280" stroke="rgba(26,26,29,0.2)" strokeWidth="1"/>
    {/* y-axis labels */}
    {[['100',80],['75',140],['50',200],['25',260]].map(([t,y], i) => (
      <text key={i} x="32" y={Number(y)+3} textAnchor="end" fontSize="9" fontFamily="Inter" fill="rgba(26,26,29,0.5)">{t}</text>
    ))}
    {/* bars: 5 weeks, animated heights */}
    {[
      { x: 100, h: 110, label: 'W1' },
      { x: 160, h: 140, label: 'W2' },
      { x: 220, h: 100, label: 'W3' },
      { x: 280, h: 170, label: 'W4' },
      { x: 340, h: 190, label: 'this' },
    ].map((b, i) => (
      <g key={i}>
        <rect x={b.x} y={280 - b.h} width="40" height={b.h}
          fill={i === 4 ? 'var(--ink-900)' : 'rgba(26,26,29,0.25)'}
          className={`bar bar-${i+1}`}/>
        {i === 4 && (
          <g>
            <rect x={b.x} y={280 - 70} width="40" height="70" fill="var(--accent-ink)" className="bar bar-5b"/>
            <line x1={b.x - 6} y1={280 - b.h} x2={b.x + 46} y2={280 - b.h} stroke="var(--accent-ink)" strokeWidth="1"/>
          </g>
        )}
        <text x={b.x + 20} y="298" textAnchor="middle" fontSize="9" fontFamily="Inter" fill="rgba(26,26,29,0.5)" letterSpacing="0.06em">{b.label}</text>
      </g>
    ))}
    {/* annotation: +12 */}
    <g transform="translate(360 70)">
      <rect width="56" height="22" rx="2" fill="var(--paper-0)" stroke="var(--ink-200)"/>
      <text x="28" y="15" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans" fill="#2f8b5c">↑ 12</text>
    </g>
    {/* labels */}
    <text x="20" y="32" fontSize="9" fontFamily="Inter" letterSpacing="0.12em" fill="rgba(26,26,29,0.4)">PROGRESS · WEEKLY</text>
    <text x="40" y="320" fontSize="9" fontFamily="Inter" fill="rgba(26,26,29,0.4)" letterSpacing="0.06em">last 5 weeks</text>
    <text x="440" y="320" textAnchor="end" fontSize="9" fontFamily="Inter" fill="rgba(26,26,29,0.4)" letterSpacing="0.06em">aanya · class ix-b</text>
  </svg>
);

// Staff: 4x4 attendance grid, cells fill in sequentially
const StaffAnim = () => {
  // states pattern for 16 cells: p=present, a=absent, l=late, e=empty
  const cells = ['p','p','p','p', 'p','p','a','p', 'p','l','p','p', 'p','p','p','a'];
  return (
    <svg viewBox="0 0 480 340" className="m-anim m-anim-staff" xmlns="http://www.w3.org/2000/svg">
      {/* outer frame */}
      <rect x="80" y="50" width="320" height="220" fill="none" stroke="rgba(26,26,29,0.15)" strokeWidth="1"/>
      {/* internal grid lines */}
      {[1,2,3].map(i => (
        <g key={i}>
          <line x1={80 + i*80} y1="50" x2={80 + i*80} y2="270" stroke="rgba(26,26,29,0.08)" strokeWidth="1"/>
          <line x1="80" y1={50 + i*55} x2="400" y2={50 + i*55} stroke="rgba(26,26,29,0.08)" strokeWidth="1"/>
        </g>
      ))}
      {/* cells */}
      {cells.map((s, i) => {
        const col = i % 4, row = Math.floor(i / 4);
        const x = 80 + col * 80, y = 50 + row * 55;
        const colors = {
          p: { bg: '#e6f1ea', fg: '#2f8b5c', mark: '✓' },
          a: { bg: '#f5e4e0', fg: '#b3402e', mark: '×' },
          l: { bg: '#f7eedf', fg: '#b07628', mark: '!' },
        }[s];
        return (
          <g key={i} className="cell" style={{ animationDelay: `${i * 80}ms` }}>
            <rect x={x+4} y={y+4} width="72" height="47" fill={colors.bg}/>
            <text x={x+40} y={y+30} textAnchor="middle" fontSize="18" fontWeight="700"
              fontFamily="Plus Jakarta Sans" fill={colors.fg}>{colors.mark}</text>
            <text x={x+40} y={y+45} textAnchor="middle" fontSize="8"
              fontFamily="Inter" fill="rgba(26,26,29,0.45)" letterSpacing="0.06em">#{i+1}</text>
          </g>
        );
      })}
      {/* row labels */}
      {['ROW A','ROW B','ROW C','ROW D'].map((t, i) => (
        <text key={i} x="70" y={50 + i*55 + 33} textAnchor="end" fontSize="9" fontFamily="Inter"
          letterSpacing="0.06em" fill="rgba(26,26,29,0.45)">{t}</text>
      ))}
      {/* column labels */}
      {['1','2','3','4'].map((t, i) => (
        <text key={i} x={80 + i*80 + 40} y="40" textAnchor="middle" fontSize="9" fontFamily="Inter"
          letterSpacing="0.06em" fill="rgba(26,26,29,0.45)">SEAT {t}</text>
      ))}
      {/* summary */}
      <text x="20" y="32" fontSize="9" fontFamily="Inter" letterSpacing="0.12em" fill="rgba(26,26,29,0.4)">IX-B · PERIOD 2</text>
      <g transform="translate(80 290)">
        <text x="0" y="9" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="600" fill="#2f8b5c">14 present</text>
        <text x="90" y="9" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="600" fill="#b3402e">2 absent</text>
        <text x="170" y="9" fontSize="11" fontFamily="Plus Jakarta Sans" fontWeight="600" fill="#b07628">1 late</text>
      </g>
    </svg>
  );
};

// Right-column small secondary card — varies per persona
const PersonaSidePanel = ({ persona }) => {
  if (persona === 'student') return (
    <div className="m-side">
      <div className="m-side-h">today's queue</div>
      <div className="m-side-list">
        <div className="m-side-item"><span className="d d-on"/>Physics — Lab 2 · now</div>
        <div className="m-side-item"><span className="d"/>Maths — Room 204</div>
        <div className="m-side-item"><span className="d"/>Hindi — Room 112</div>
        <div className="m-side-item"><span className="d"/>Break — cafeteria</div>
        <div className="m-side-item done"><span className="d d-done"/>Assembly</div>
      </div>
      <div className="m-side-foot">
        <div className="m-side-stat"><div className="v t-num">3</div><div className="l">homework</div></div>
        <div className="m-side-stat"><div className="v t-num">85.2</div><div className="l">term avg</div></div>
      </div>
    </div>
  );
  if (persona === 'parent') return (
    <div className="m-side">
      <div className="m-side-h">aanya · this week</div>
      <div className="m-side-bigstat">
        <div className="v t-num">82<span>%</span></div>
        <div className="l">attendance · ↑ 2 vs last week</div>
      </div>
      <div className="m-side-list">
        <div className="m-side-row"><span>homework done</span><strong>3 / 4</strong></div>
        <div className="m-side-row"><span>term average</span><strong>85.2</strong></div>
        <div className="m-side-row"><span>fee due</span><strong>₹12,400</strong></div>
      </div>
      <div className="m-side-foot">
        <button className="m-side-btn">save weekly digest as PDF</button>
      </div>
    </div>
  );
  // staff
  return (
    <div className="m-side">
      <div className="m-side-h">needs your attention</div>
      <div className="m-side-list">
        <div className="m-side-task">
          <div className="m-side-task-h">12 lab reports</div>
          <div className="m-side-task-s">awaiting grade · due Wed</div>
        </div>
        <div className="m-side-task">
          <div className="m-side-task-h">leave request · Rohan J.</div>
          <div className="m-side-task-s">14–16 may · family wedding</div>
        </div>
        <div className="m-side-task">
          <div className="m-side-task-h">circular sign-off</div>
          <div className="m-side-task-s">sports day · 2h ago</div>
        </div>
      </div>
      <div className="m-side-foot">
        <div className="m-side-stat"><div className="v t-num">4</div><div className="l">classes today</div></div>
        <div className="m-side-stat"><div className="v t-num">128</div><div className="l">students</div></div>
      </div>
    </div>
  );
};

// Three pillars (after scroll sequence)
const Pillars = () => (
  <section className="m-pillars">
    <div className="m-pillars-inner">
    <div className="m-section-head">
      <div className="eyebrow">why shiksha360</div>
      <h2 className="m-section-h">Built around how a school day actually works.</h2>
    </div>
    <div className="m-pillars-grid">
      {[
        { i: 'clock',
          h: 'time-aware by default',
          b: 'The interface knows what period it is. Surfaces what matters in the next 20 minutes, hides the rest.' },
        { i: 'message-square',
          h: 'one thread per teacher',
          b: 'No group chats, no broadcast spam. A calm one-to-one line between every parent and every subject teacher.' },
        { i: 'file-text',
          h: 'a paper trail without paper',
          b: 'Attendance, grades, and fees archived term-by-term. Print or download anything as a clean PDF.' },
      ].map(p => (
        <div key={p.h} className="m-pillar">
          <div className="m-pillar-ico"><Icon name={p.i} size={22}/></div>
          <h3 className="m-pillar-h">{p.h}</h3>
          <p className="m-pillar-b">{p.b}</p>
        </div>
      ))}
    </div>
    </div>
  </section>
);

const Quote = () => (
  <section className="m-quote">
    <div className="m-quote-inner">
      <div className="m-quote-mark">"</div>
      <p className="m-quote-text">
        We moved from four different apps to one. The parents stopped calling about
        what their child's homework was, and our teachers got a Friday afternoon back.
      </p>
      <div className="m-quote-attr">
        <Avatar initials="LK" size={40}/>
        <div>
          <div className="m-quote-name">Lalitha Krishnamurthy</div>
          <div className="m-quote-role">Principal · Greenfield International, Bengaluru</div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="m-footer">
    <div className="m-footer-inner">
      <div className="m-footer-brand">
        <BrandLockup/>
        <div className="m-footer-blurb">
          One window every school family looks through. Made with care in Bengaluru.
        </div>
      </div>
      <div className="m-footer-cols">
        {[
          { h: 'platform', l: ['for schools', 'for families', 'integrations', 'security'] },
          { h: 'company', l: ['stories', 'careers', 'pressroom', 'contact'] },
          { h: 'support', l: ['help center', 'community', 'status', 'changelog'] },
        ].map(c => (
          <div key={c.h} className="m-footer-col">
            <div className="m-footer-h">{c.h}</div>
            {c.l.map(x => <a key={x}>{x}</a>)}
          </div>
        ))}
      </div>
    </div>
    <div className="m-footer-base">
      <span>© 2026 Shiksha360 Technologies Pvt. Ltd.</span>
      <span>privacy · terms · contact@shiksha360.in</span>
    </div>
  </footer>
);

Object.assign(window, { MarketingTopNav, Hero, PersonaScroll, Pillars, Quote, Footer });
