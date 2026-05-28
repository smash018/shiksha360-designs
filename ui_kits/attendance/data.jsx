// Shared mock data for the Shiksha360 Attendance prototype.
// Single source of truth so screens share consistent students, classes, periods, leaves.

const TODAY = 'Mon, 12 May';

// 16 students in IX-B Physics, period 2
const IXB = [
  { r: 1,  n: 'Aanya Sharma',      i: 'AS', t: 0 },
  { r: 2,  n: 'Aarush Mehta',      i: 'AM', t: 0 },
  { r: 3,  n: 'Ananya Krishnan',   i: 'AK', t: 0 },
  { r: 4,  n: 'Diya Nair',         i: 'DN', t: 2 }, // absent, no leave
  { r: 5,  n: 'Ishaan Khanna',     i: 'IK', t: 0 },
  { r: 6,  n: 'Kabir Patel',       i: 'KP', t: 1 }, // late
  { r: 7,  n: 'Mihika Roy',        i: 'MR', t: 0 },
  { r: 8,  n: 'Neel Banerjee',     i: 'NB', t: 0 },
  { r: 9,  n: 'Priya Reddy',       i: 'PR', t: 0 },
  { r: 10, n: 'Rohan Joshi',       i: 'RJ', t: 3 }, // approved leave
  { r: 11, n: 'Saanvi Singh',      i: 'SS', t: 2 }, // absent, no leave
  { r: 12, n: 'Tanvi Verma',       i: 'TV', t: 0 },
  { r: 13, n: 'Uday Iyer',         i: 'UI', t: 0 },
  { r: 14, n: 'Vihaan Kapoor',     i: 'VK', t: 0 },
  { r: 15, n: 'Yash Kumar',        i: 'YK', t: 0 },
  { r: 16, n: 'Zara Khan',         i: 'ZK', t: 0 },
];
// t: 0=present, 1=late, 2=absent (no leave), 3=on leave (auto)

const CLASSES = [
  { id: 'IX-A', name: 'Class IX-A', present: 38, total: 42, status: 'marked' },
  { id: 'IX-B', name: 'Class IX-B', present: 13, total: 16, status: 'live' },
  { id: 'IX-C', name: 'Class IX-C', present: 41, total: 41, status: 'marked' },
  { id: 'X-A',  name: 'Class X-A',  present: 39, total: 40, status: 'marked' },
  { id: 'X-B',  name: 'Class X-B',  present: 37, total: 40, status: 'marked' },
  { id: 'XI-S', name: 'Class XI-Sci',present: 32, total: 34, status: 'pending' },
  { id: 'XI-C', name: 'Class XI-Com',present: 28, total: 30, status: 'pending' },
  { id: 'XI-H', name: 'Class XI-Hum',present: 22, total: 24, status: 'pending' },
];

const PERIODS = [
  { id: 1, t: '7:45',  n: 'Assembly',   s: 'all',    state: 'done' },
  { id: 2, t: '8:30',  n: 'Physics',    s: 'IX-B',   state: 'now' },
  { id: 3, t: '9:20',  n: 'Physics',    s: 'X-A',    state: 'next' },
  { id: 4, t: '10:10', n: 'free',       s: '',       state: 'next' },
  { id: 5, t: '11:30', n: 'Physics',    s: 'XI-Sci', state: 'next' },
  { id: 6, t: '12:20', n: 'Physics',    s: 'IX-A',   state: 'next' },
];

const STAFF = [
  { id: 's1', n: 'Ms. Iyer',      s: 'Physics',     in: '7:38am', out: null,    state: 'in',   sub: 'Class XI-Sci' },
  { id: 's2', n: 'Mr. Rao',       s: 'Mathematics', in: '7:42am', out: null,    state: 'in',   sub: null },
  { id: 's3', n: 'Mrs. D\u2019Souza', s: 'English',     in: null,     out: null,    state: 'leave', sub: 'sick · 2 days' },
  { id: 's4', n: 'Mr. Kapoor',    s: 'Chemistry',   in: '7:55am', out: null,    state: 'late', sub: null },
  { id: 's5', n: 'Ms. Banerjee',  s: 'Hindi',       in: '7:30am', out: null,    state: 'in',   sub: null },
  { id: 's6', n: 'Mr. Verma',     s: 'Soc. Studies',in: null,     out: null,    state: 'absent', sub: 'no leave filed' },
  { id: 's7', n: 'Ms. Pillai',    s: 'Biology',     in: '7:36am', out: null,    state: 'in',   sub: null },
  { id: 's8', n: 'Mr. Khanna',    s: 'P.E.',        in: '7:48am', out: null,    state: 'in',   sub: null },
];

// Substitute candidates with subject match + free period match
const SUBSTITUTES = [
  { id: 'sub1', n: 'Mr. Rao',       s: 'Mathematics', match: 0.65, free: ['P2','P3','P5'], load: 4 },
  { id: 'sub2', n: 'Ms. Pillai',    s: 'Biology',     match: 0.92, free: ['P2','P4','P5'], load: 3, recommended: true },
  { id: 'sub3', n: 'Ms. Banerjee',  s: 'Hindi',       match: 0.31, free: ['P2'],          load: 6 },
  { id: 'sub4', n: 'Mr. Khanna',    s: 'P.E.',        match: 0.18, free: ['P2','P3'],     load: 2 },
];

const ABSENCES_TODAY = [
  { id: 'a1', s: 'Diya Nair',      cls: 'IX-B', r: 4,  reason: null,                     status: 'alert',  contact: 'Mrs. Nair',     when: '8:32am' },
  { id: 'a2', s: 'Saanvi Singh',   cls: 'IX-B', r: 11, reason: 'fever, will be back wed',status: 'ack',    contact: 'Mr. Singh',     when: '8:45am' },
  { id: 'a3', s: 'Aryan Kapoor',   cls: 'X-A',  r: 18, reason: null,                     status: 'escalate',contact: 'Mrs. Kapoor',  when: '8:50am' },
  { id: 'a4', s: 'Pooja Mathur',   cls: 'XI-Sci',r: 7, reason: 'family function planned',status: 'ack',    contact: 'Mr. Mathur',    when: '9:01am' },
  { id: 'a5', s: 'Aditi Bhatt',    cls: 'X-B',  r: 22, reason: null,                     status: 'alert',  contact: 'Mrs. Bhatt',    when: '9:05am' },
];

const LEAVE_REQUESTS = [
  { id: 'l1', who: 'Rohan Joshi',   role: 'student', cls: 'IX-B', from: 'Tue, 13 May', to: 'Thu, 15 May', days: 3, type: 'planned', reason: 'family wedding', status: 'pending', filedBy: 'Mr. Joshi (parent)', filed: '2h ago' },
  { id: 'l2', who: 'Mrs. D\u2019Souza',role:'staff',   cls: 'English dept', from: 'Mon, 12 May', to: 'Tue, 13 May', days: 2, type: 'sick',   reason: 'viral fever',    status: 'approved', filedBy: 'self', filed: 'yesterday', impact: '8 periods · subs assigned' },
  { id: 'l3', who: 'Pooja Mathur',  role: 'student', cls: 'XI-Sci',from: 'Mon, 12 May',to: 'Mon, 12 May', days: 1, type: 'personal', reason: 'family function',status: 'approved', filedBy: 'Mr. Mathur (parent)', filed: 'Sun' },
  { id: 'l4', who: 'Mr. Khanna',    role: 'staff',   cls: 'P.E. dept',    from: 'Fri, 16 May', to: 'Fri, 16 May', days: 1, type: 'personal',reason: 'medical appt',   status: 'pending', filedBy: 'self', filed: '4h ago' },
  { id: 'l5', who: 'Ananya Krishnan',role:'student',cls: 'IX-B', from: 'Wed, 21 May', to: 'Fri, 23 May', days: 3, type: 'sick',   reason: 'recovery from minor surgery',status: 'pending', filedBy: 'Mrs. Krishnan (parent)', filed: '1d ago', attachment: 'medical_cert.pdf' },
  { id: 'l6', who: 'Kabir Patel',   role: 'student', cls: 'IX-B', from: 'Fri, 09 May', to: 'Fri, 09 May', days: 1, type: 'sick',   reason: 'stomach flu',    status: 'declined', filedBy: 'Mrs. Patel (parent)', filed: 'last fri', note: 'submitted after the fact, marked absent' },
];

// Last 30 days presence rhythm for IX-B (rows = students, cols = days)
// 0=present,1=late,2=absent,3=leave,4=holiday,5=weekend,6=future
const RHYTHM_DAYS = 30;
function genRhythm() {
  const rows = IXB.slice(0, 12).map(s => {
    const arr = [];
    for (let d = 0; d < RHYTHM_DAYS; d++) {
      const dayOfWeek = (d + 2) % 7; // align so weekend lands on 0,6
      if (dayOfWeek === 0) { arr.push(5); continue; }
      if (d === 8) { arr.push(4); continue; } // a holiday
      if (d > 22) { arr.push(6); continue; }
      const rand = (s.r * 31 + d * 17) % 100;
      if (rand < 6) arr.push(2);
      else if (rand < 10) arr.push(1);
      else if (rand < 13 && s.r === 10) arr.push(3);
      else arr.push(0);
    }
    return { ...s, days: arr };
  });
  return rows;
}
const RHYTHM = genRhythm();

// Chronic absentees (below 75%)
const CHRONIC = [
  { n: 'Aryan Kapoor', cls: 'X-A',   pct: 62, trend: -8,  flags: 3 },
  { n: 'Diya Nair',    cls: 'IX-B',  pct: 71, trend: -5,  flags: 2 },
  { n: 'Saanvi Singh', cls: 'IX-B',  pct: 73, trend: -3,  flags: 1 },
  { n: 'Aditi Bhatt',  cls: 'X-B',   pct: 68, trend: -6,  flags: 2 },
  { n: 'Vivaan Sethi', cls: 'XI-Hum',pct: 64, trend: -10, flags: 4 },
];

// 14-day school-wide attendance % series for the sparkline
const SCHOOL_SERIES = [94, 96, 93, 95, 97, 91, 94, 96, 95, 93, 96, 97, 95, 92];

Object.assign(window, {
  TODAY, IXB, CLASSES, PERIODS, STAFF, SUBSTITUTES,
  ABSENCES_TODAY, LEAVE_REQUESTS, RHYTHM, RHYTHM_DAYS, CHRONIC, SCHOOL_SERIES,
});
