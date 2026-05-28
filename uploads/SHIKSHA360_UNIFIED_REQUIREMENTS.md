# Shiksha360 - Unified Product, Design, and UI Requirements
## Three Surfaces, One Backend, Zero Duplication

---

## 0. Architecture Philosophy

Shiksha360 is not one app with role-switching. It is three deliberately separate surfaces, each purpose-built for its user's cognitive context, device, and interaction speed. They share a single unified API layer and database, but their UI, density, and interaction models are fundamentally different.

The golden rule: every piece of data is created once, in one surface, and consumed in multiple surfaces. The ERP configures. The Teacher App inputs. The Parent App consumes. No data is ever entered twice.

| Surface | Platform | Philosophy | Data Role |
|---|---|---|---|
| Parent App | Mobile-first, iOS and Android | Radical simplicity: consume, react, approve | Read-heavy, action-light |
| Teacher App | Mobile-first, iOS and Android | Speed-of-use: 2 taps, 60 seconds | Write-heavy, speed-critical |
| School ERP | Web dashboard, desktop 1280px+ | Full control: configure, monitor, report | Full CRUD, admin-only |

---

## 1. Design System - Shared DNA, Separate Expression

All three surfaces share the Shiksha360 brand identity, design tokens, typography, icon language, and semantic rules. They do not use color as the primary differentiator between audiences. Instead, the surfaces feel distinct through density, radius, spacing, shadow, and interaction speed.

The goal: a parent, a teacher, and a principal should all feel they are using the same product. The neutral base creates unity. Semantic signals create intelligence: each stakeholder sees exactly what needs their attention, nothing more.

### 1.1 Neutral Scale - The Entire UI Lives Here

All backgrounds, cards, borders, dividers, and text come from one warm-toned neutral scale. The warmth comes from a slight yellow-brown undertone, like aged paper, parchment, and warm cream.

```css
:root {
  --n0:   #FDFCF8; /* Page background: warm paper white */
  --n50:  #F7F5EF; /* App shell, sidebar background */
  --n100: #EFECE3; /* Card background */
  --n150: #E6E2D8; /* Elevated card, input fill */
  --n200: #D9D5C9; /* Border default */
  --n300: #C2BDB0; /* Border strong, dividers */
  --n400: #A09890; /* Placeholder, disabled text */
  --n500: #7D746B; /* Secondary text, captions */
  --n600: #5C544C; /* Body text */
  --n700: #3D3731; /* Labels, subheadings */
  --n800: #2A2420; /* Headings */
  --n900: #1A1512; /* Primary text: near-black with warmth */
}
```

Usage map:

| Purpose | Tokens |
|---|---|
| Backgrounds | `--n0` page, `--n50` shell, `--n100` cards, `--n150` inputs |
| Borders | `--n200` default, `--n300` emphasis and focus rings |
| Text | `--n900` primary, `--n700` subheadings, `--n600` body, `--n500` captions, `--n400` placeholder |

Neutral tokens never carry meaning. Never use them for status.

### 1.2 Brand Accent - One Color, Used Sparingly

```css
:root {
  --brand:    #3D5636; /* Muted forest: earthy, institutional */
  --brand-lt: #EBF2E8; /* Active nav background tint */
  --brand-tx: #2C4228; /* Brand text on light backgrounds */
}
```

Brand appears on:

- Primary CTA button fill: Submit, Pay Now, Approve, Generate
- Active sidebar nav item: left border and background tint
- Progress bars and completion fill
- Shiksha360 wordmark
- Checkbox checked state

Brand never appears on:

- Card backgrounds
- Section or module headers
- Decorative elements
- More than 1-2 elements per screen

### 1.3 Semantic Signals - Status and Urgency Only

Semantic colors appear only when they carry meaning. They are never decorative. Never use color alone: every semantic state must include icon + label + color.

```css
:root {
  /* Danger: absent, overdue, escalation, failed */
  --d-bg: #FFF3F2;
  --d-bd: #F5C5C2;
  --d-tx: #8B1A1A;
  --d-ic: #C4453A;

  /* Warning: below threshold, deadline approaching, lag */
  --w-bg: #FFF8ED;
  --w-bd: #F5D99A;
  --w-tx: #7A4A00;
  --w-ic: #D4890A;

  /* Success: present, approved, confirmed, received */
  --s-bg: #F3FAF3;
  --s-bd: #B8DDB8;
  --s-tx: #1A5C1A;
  --s-ic: #3D8B37;

  /* Info: upcoming, scheduled, new circular */
  --i-bg: #F2F5FA;
  --i-bd: #BAC8DE;
  --i-tx: #1E3A5F;
  --i-ic: #4A6FA5;

  /* Locked: marks sealed, timetable published, confirmed */
  --l-bg: #F5F3FF;
  --l-bd: #C8C0E8;
  --l-tx: #2D2060;
  --l-ic: #5A4DB5;
}
```

Semantic color use examples:

| Scenario | Correct Treatment |
|---|---|
| Student absent | Danger badge on student name row |
| Attendance at 68% | Warning card with threshold message |
| Marks deadline in 2 days | Warning badge on Marks nav tab |
| Escalation pending | Danger-colored metric value in ERP dashboard |
| Payment received | Success toast |
| Marks locked | Locked badge per subject row |

Semantic color never appears on:

- Navigation active state, which uses brand only
- Section or module headers
- Entire table row backgrounds; use a badge in the relevant cell instead
- Card frame or border, except alert-card interiors
- Decorative dividers or icons
- More than one semantic level per element

### 1.4 Surface Differentiation

Because color is not used to differentiate the three products, surfaces are told apart by form language: radius, density, shadow, padding, and row height. The palette is identical. The feel is different. All UI should feel slightly squarish: cards, panels, buttons, inputs, tabs, alerts, table containers, chips, and progress elements must use border radii in the 2px-4px range.

| Surface | Radius | Shadow | Padding | Row Height |
|---|---:|---|---:|---:|
| Parent App | 4px | Flat + small shadow | 18-20px | 64px minimum |
| Teacher App | 3px | None | 12-14px | 48px |
| School ERP | 2px | None | 10-12px | 36px |

Parent App cards feel like warm paper. Teacher App cards feel like a focused checklist. ERP feels like a control panel. Same material, three different densities.

### 1.5 Typography

Use only these typefaces:

| Role | Typeface |
|---|---|
| Display and headings | Instrument Serif |
| Body, UI, labels | DM Sans |
| Data, IDs, codes, roll numbers, marks, timestamps | JetBrains Mono |

Do not use Inter, Roboto, or system fonts.

Surface-specific scale:

| Surface | Title | Section | Body / Cell | Caption / Header |
|---|---|---|---|---|
| Parent App | 24px / 600 | 18px / 600 | 15px / 400 | 13px |
| Teacher App | 20px / 600 | 15px / 600 | 14px / 400 | 12px |
| School ERP | 22px / 600 | 15px / 600 | 13px / 400 table cell | 11px / 600 / uppercase table header |

### 1.6 Iconography

Use Lucide React across all surfaces. Status always uses icon + color + label, never color alone.

| Status | Icon |
|---|---|
| Present | `circle-check` |
| Absent | `circle-x` |
| Late | `clock` |
| Pending | `hourglass` |
| Approved | `check-check` |
| Rejected | `x` |
| Escalated | `alert-triangle` |
| Locked | `lock` |

### 1.7 Alert Card Pattern

When a card itself signals urgency, it may take semantic coloring. The left border accent is the primary signal. The frame radius stays `0` on the left.

```css
.alert-danger {
  background: var(--d-bg);
  border: 0.5px solid var(--d-bd);
  border-left: 2.5px solid var(--d-ic);
  border-radius: 0 4px 4px 0;
  padding: 8px 10px;
}
```

Apply the same structure for warning, success, info, and locked states by swapping the semantic token family.

### 1.8 Progress Bars

Default fill is brand. Override with semantic color only when the value crosses a meaningful threshold.

```css
.progress-track {
  background: var(--n200);
  border-radius: 4px;
  height: 4px;
}

.progress-fill {
  background: var(--brand);
}

.progress-fill.warn {
  background: var(--w-ic);
}

.progress-fill.crit {
  background: var(--d-ic);
}
```

### 1.9 Navigation

ERP sidebar:

- Active: `border-left: 2.5px solid var(--brand)`, background `var(--brand-lt)`, text `var(--brand-tx)`
- Inactive: no border, text `var(--n500)`, icon `var(--n400)`

Mobile bottom tabs:

- Active: brand-colored indicator line + icon, label `var(--n900)`
- Inactive: icon `var(--n400)`, label `var(--n500)`

Navigation badges:

- Urgent items, escalations, overdue: danger badge color
- Normal pending count: `var(--n700)` background with `var(--n0)` text

### 1.10 Screen-by-Screen Guardrail Checklist

Before any screen ships, verify:

- [ ] All backgrounds come from `--n0` through `--n150` only
- [ ] All borders come from `--n200` or `--n300` only
- [ ] All text comes from `--n400` through `--n900` only
- [ ] Semantic color appears only where it carries meaning
- [ ] Every semantic use has icon + label, not color alone
- [ ] Brand accent appears on at most 1-2 interactive elements per screen
- [ ] Screen reads coherently in grayscale
- [ ] Border radius stays in the 2px-4px range across UI elements
- [ ] Parent cards use 4px radius, Teacher cards use 3px, ERP cards use 2px
- [ ] Fonts are Instrument Serif, DM Sans, and JetBrains Mono only
- [ ] No Inter, Roboto, or system fonts
- [ ] No legacy surface identifier colors appear in UI surfaces: `#275A0A`, `#3C3489`, `#085041`

---

## 2. Surface A - Parent App Mobile

### 2.1 Design Philosophy

The Parent App answers one question within 2 seconds of opening: "What does my child's day look like today?"

Parents should never need to enter data except for three actions:

- Raise a leave request
- Book a PTM slot
- Make a fee payment

Everything else is pushed to them.

Visual tone: calm, trustworthy, card-based, and mobile-first. Think a premium banking app rather than a school management tool. Use large type, generous padding, squared 4px cards, muted neutral surfaces, and clear semantic signals. No data tables. No admin jargon.

Critical feature: child switcher. Indian families often have 2-3 children in the same school. A persistent switcher at the top of every screen lets parents toggle children without re-navigating. It remembers the last-selected child across sessions.

### 2.2 Navigation

Bottom tab bar, maximum 5 tabs:

1. Home - today's snapshot
2. Academics - report cards, syllabus, homework
3. Attendance - calendar heatmap, leave requests
4. Fees - dues, payments, receipts
5. More - profile, communication, PTM, student profile, settings

### 2.3 Notification Tiers

| Tier | Behavior | Examples | Parent Control |
|---|---|---|---|
| Tier 1 Critical | Always pushed immediately | Absence alert, exam result, fee overdue, emergency circular | Cannot disable |
| Tier 2 Daily digest | Batched once daily in the evening | What was taught today, homework assigned, upcoming deadlines | Toggle on/off |
| Tier 3 Weekly digest | Batched once weekly on Sunday | Syllabus progress, attendance percentage, school newsletter | Toggle on/off |

### 2.4 Parent App Screens

#### P1. Home Dashboard

- Child switcher in the top bar with avatar, name, class, and section
- Today card with timetable as a simple period list
- Attendance status badge: Present, Not yet marked, Absent
- Pending actions stack with 0-3 cards, such as leave reason needed, fee due, PTM slot available
- Active alerts banner for emergency circulars and absence without leave

#### P2. Academics - Report Cards

- Term selector: Term 1, Term 2, Annual
- Subject-wise marks and grades as horizontal bar cards
- Each subject card shows Subject, Marks, Grade, and Class Avg
- Overall rank, percentage, pass/fail badge
- Download PDF button
- Small sparkline per subject showing term-over-term trajectory

#### P3. Academics - Syllabus Progress

- Subject list with progress ring or progress bar
- Tap subject to view topic list
- Topic states: covered, upcoming, skipped
- What was taught today card at top, auto-populated from Teacher App input
- Weak topic flags on topics with low test scores
- Tap weak topic to view suggested revision resources

#### P4. Academics - Homework

- Today's assignments at top
- Assignment card includes subject, description, due date
- Submission status per assignment: Submitted, Pending, Overdue
- Teacher feedback inline when available
- Upcoming deadlines calendar strip

#### P5. Attendance - Calendar Heatmap

- Month-view calendar
- Statuses: present, absent, late, holiday, future
- Tap a date for detail: period-wise attendance and absence reason
- Running stats bar: Present percentage, Absent count, Late count
- 75 percent threshold warning using semantic warning or danger alert card

#### P6. Attendance - Leave Request

- Raise new request
- Date range picker
- Reason type: Sick, Personal, Planned
- Free text reason
- Optional attachment
- My requests list as status cards: Pending, Approved, Rejected
- Each request shows teacher name and timestamp
- Minimal form: 3 core fields maximum, large buttons, mobile keyboard-optimized

#### P7. Fees - Dashboard

- Outstanding balance card with bold amount, due date, and overdue flag
- Pay Now primary CTA to payment gateway
- Payment history list: date, amount, receipt number, status
- Receipt download per transaction
- Fee breakdown accordion: Tuition, Transport, Lab, Activities, and other components

#### P8. Communication - Circulars and Chat

- School circular card list with date, title, and priority badge
- Tap circular to view full circular
- Class teacher chat as a simple text-only message thread
- Parent can message; teacher responds
- PTM slot booking with available dates and times as a slot grid
- Tap slot to book and view confirmation card

#### P9. Student Profile - Digital Academic Passport

- Student photo, name, USI, class, section, roll number
- School history timeline: schools attended, years, grades
- Performance timeline: term-wise results as a line chart across years
- Document vault: birth certificate, Aadhaar, previous TC, and other uploaded documents
- View-only screen designed to be shown to other schools as a digital transfer record

#### P10. Student View - Class 6-12 Students

- Same app, different login with student credentials
- Shows timetable, syllabus tracker, homework, results, attendance
- Does not show fee payment, parent leave requests, or parent-teacher messaging
- Class 11-12 additions: raise own leave requests, access USI profile, access document vault for college applications

---

## 3. Surface B - Teacher App Mobile

### 3.1 Design Philosophy

Every feature should be reachable in 2 taps and completable in 60 seconds. A teacher has 5 minutes between periods. The app must load instantly, show what is relevant right now, and let the teacher complete core tasks without scrolling, searching, or navigating.

Present is the default attendance state. Only exceptions require a tap.

Visual tone: efficient, compact, task-oriented. Think a professional POS-like tool: dense but not cluttered, high contrast for quick scanning, prominent action buttons, 3px radius, no shadow, and checklist-like cards. The Teacher App is differentiated by density and speed, not by a unique color palette.

Critical feature: role-context switching. A teacher who is class teacher for 7A, subject teacher for 7B Maths, and subject teacher for 8A Maths should see different capabilities depending on context.

- As class teacher: leave inbox, parent messages, full student profiles
- As subject teacher: marks entry, syllabus tracker, homework
- Context can be implicit based on current period or explicit through manual role toggle

Offline capability: attendance marking must work offline. Data syncs when connectivity returns.

### 3.2 Navigation

Bottom tab bar, maximum 5 tabs:

1. Today - period timeline, current context
2. Classes - assigned classes and per-class actions
3. Marks - marks entry and exam duties
4. Tasks - lesson plans, homework, pending approvals
5. Me - profile, leave, timetable, payslip, substitution duties

### 3.3 Teacher App Screens

#### T1. Today View - Anchor Screen

- Vertical period timeline for today
- Current or next period highlighted with a now indicator
- Each period card shows Time, Class, Subject, Room
- Substitute duty badge on period with original teacher, class, subject, and room
- Tap a period to expand quick actions:
  - Mark Attendance opens class register
  - Mark Topic Done opens one-tap syllabus tracker
- Free periods shown in neutral disabled styling with no action needed
- Top bar shows date, total periods today, pending task count badge

#### T2. Attendance Marking

- Class header: Class, Period, Student count
- Compact grid of student avatars and names
- Default state: All Present
- Teacher taps only exceptions to toggle Absent or Late
- Opening state should communicate Mark All Present without requiring extra work
- Submit button at bottom with count summary
- Offline indicator badge when no connectivity: "Will sync when online"
- After submit: lock state and confirmation toast

#### T3. Class Register - Class Teacher Context

- Student list for class teacher class
- Each row shows photo, name, roll number, attendance percentage badge, recent alerts
- Chronic absentee flag when applicable
- Tap student for detail card: attendance history, recent marks, parent contact, leave history
- Tabs: Students, Leave Requests, Messages

#### T4. Leave Request Inbox - Class Teacher

- Card per request with student name, dates, reason, type, parent name
- Swipe right to approve
- Swipe left to reject with confirmation
- Escalate button forwards to admin
- Approved requests auto-mark attendance as absent with leave

#### T5. Marks Entry

- Subject, class, and exam selector at top
- Student list with inline marks input per student
- Numeric-only keyboard
- Enter auto-advances to next student
- Validation: range check, max marks check, outlier highlight
- Outliers include score under 20 or above class average plus 2 standard deviations
- Running stats footer: entries complete, average, highest, lowest
- Submit sends to HoD review pipeline
- Edit lock countdown, such as "Correction window closes in 2d 14h"

#### T6. Exam Duty View

- Upcoming invigilation duties list
- Each duty shows date, time, room, exam, class
- Exam-day hall attendance marking
- Irregularity log: student name, type, notes
- Irregularity types: malpractice, late entry, absent
- Script bundle handoff tracking

#### T7. Syllabus Tracker - One-Tap Topic Marking

- Current week's planned topics for subject and class
- Each topic has checkbox strip: Done, Partial, Skipped
- Completion bar versus pacing plan
- On-track progress uses brand fill
- Behind state uses warning overlay
- Lag alert shows amber semantic warning card with Replan action
- Weekly lesson plan view with planned topics and attached resources

#### T8. Homework Manager

- Create assignment with subject, class, topic, description, due date, attachments
- Track submissions with student list and Submitted/Pending status
- Mark as reviewed
- Grade inline when relevant

#### T9. My Profile and HR

- Week-grid personal timetable
- Leave balance: Casual, Sick, Earned
- Visual bar per leave type
- Apply for leave: date range, type, reason
- Request goes to Principal approval
- Substitute duty notifications with full context
- Monthly payslip view and download

#### T10. Role Context Switcher

- Accessible from any screen as persistent top element or gesture
- Shows current context, such as "Class Teacher: 7A" or "Subject: Maths -> 7B"
- Tap to switch among available contexts
- Auto-switches based on current period in Today View when implicit
- Capability set changes based on selected context

---

## 4. Surface C - School ERP Web Dashboard

### 4.1 Design Philosophy

The School ERP answers five questions at a glance every morning:

1. What is today's attendance across the school?
2. Which classes have uncovered periods?
3. Which teachers have not submitted marks yet?
4. How much fee collection happened yesterday?
5. Which escalations are pending?

Everything else lives in a reporting center that pulls live data from all modules: syllabus completion, exam analytics, chronic absentee lists, teacher workload, fee defaulters, board compliance exports, and operational reports.

Visual tone: Bloomberg-meets-Scandinavian. High data density for admins, compact tables, multi-column layouts, dashboard widgets, clean grid, sharp typography, subtle borders, 2px radius, and desktop-only workflows. No mobile-responsive compromise: this is designed for 1280px+ screens and multi-tab workflows.

Critical feature: role-based views within the same interface.

| Role | Access Scope |
|---|---|
| Principal | Full access to every module, report, and setting |
| Academic Coordinator | Syllabus, exams, timetable, academic reports; no fees or HR |
| Accountant | Fees, payments, financial reports; no marks or attendance |
| HoD | Department teachers, lesson plans, marks pipelines, syllabus completion; no other departments |
| IT Admin | Settings, audit log, role permissions, branding |

### 4.2 Layout Structure

```text
+----------------------------------------------------------------+
| Top Bar: School logo + name | Search Cmd+K | Notifs | Profile  |
+--------+-------------------------------------------------------+
|        |                                                       |
| Side   | Main Content Area                                     |
| bar    |                                                       |
| Nav    | +----------------------+ +--------------------------+ |
|        | | Primary View         | | Detail Panel             | |
|        | | Table/Grid/Calendar  | | Slide-out on row click   | |
|        | +----------------------+ +--------------------------+ |
|        |                                                       |
+--------+-------------------------------------------------------+
| Status Bar: Connected users | Sync status | Academic year       |
+----------------------------------------------------------------+
```

Sidebar:

- Collapsible
- Module icons and labels
- Active state indicator using brand only
- Badge counts for pending actions
- Module groups: Academic, Administrative, System

Main content:

- Breadcrumb trail on every page
- Table-first design
- Sortable columns
- Inline filters
- Bulk actions
- Pagination

Detail panel:

- Slides out from the right on row click
- Shows full record detail without losing table context

### 4.3 Sidebar Navigation

Academic:

- Dashboard
- Admissions
- Attendance
- Course and Syllabus
- Timetable
- Exams and Results

Administrative:

- Fee Management
- HR and Payroll
- Communication
- Transfers
- Student Records

System:

- Reports and Analytics
- Settings
- Audit Log

### 4.4 ERP Screens

#### E1. Principal's Morning Dashboard

- Five headline metric cards in a row:
  - Today's attendance percentage with 7-day sparkline
  - Uncovered periods with danger state if above zero
  - Pending marks submission count with teacher names on hover
  - Yesterday's fee collection with target indicator
  - Escalations pending with jump to queue
- 2 x 2 summary widget grid:
  - Attendance heatmap by grade
  - Syllabus completion bar chart by subject
  - Admission pipeline mini-kanban
  - Upcoming next 7 days: exams, PTMs, holidays, deadlines

#### E2. Global Search - Cmd+K Command Palette

- Modal overlay
- Keyboard-first
- Search students by name, roll number, USI
- Search staff by name or employee ID
- Search classes and subjects
- Recent searches section
- Quick actions:
  - Mark attendance for a class
  - Enter marks for subject and class
  - View fee defaulters

#### E3. Notification Centre

- Bell icon in top bar opens dropdown panel
- Grouped by module: Attendance, Exams, Admissions, Fees
- Each item has timestamp, message, deep link
- Read and unread visual states
- Mark all read action

---

## 5. Admissions Module

### E4. Admission Pipeline - Kanban View

- Columns: Applied, Under Review, Shortlisted, Test Scheduled, Result Pending, Merit/Waitlist, Offer Issued, Fee Paid, Seat Confirmed, Onboarded
- Each card shows student name, applied grade, date applied, parent contact, document status
- Document status uses semantic icon badges: verified, pending, missing
- Drag cards between columns with validation; cannot skip stages
- Filter bar: grade, date range, status
- Bulk actions: Move to Shortlisted, Reject, Request Docs

### E5. Application Review - Table and Detail Panel

- Table columns: student name, parent name, grade applied, date, status, docs status, assigned reviewer
- Click row to open slide-out panel
- Detail panel includes full application form, uploaded documents, per-document Verify/Reject, notes thread, action buttons
- Smart form preview of what parent submitted

### E6. Test and Interview Scheduler

- Calendar view for admin-created slots
- Slot fields: date, time, duration, room, capacity
- Auto-sends invite to shortlisted parents with slot booking link
- Booking status: Sent, Booked, No-show
- Auto reminders before test day by SMS or push

### E7. Merit List and Waitlist

- Ranked table: rank, student name, test score, interview score, total, status
- Statuses: Merit, Waitlist, Rejected
- Drag to reorder waitlist manually
- Issue Offer per row opens deadline picker and generated offer letter preview
- Offer tracking: Issued, Accepted, Expired, Declined

### E8. Seat Confirmation and Onboarding

- Fee payment tracker: student, offer date, deadline, payment status, amount
- On payment, auto-generates Student ID and assigns Class + Section
- Parent onboarding checklist per student:
  - Download app
  - Complete profile
  - Upload documents
  - Acknowledge handbook
  - Collect kit

---

## 6. Attendance Module

### E9. School-Wide Attendance Dashboard

- Today's real-time snapshot: total present, absent, late, unmarked
- By-grade breakdown table with percentage per grade
- By-class drilldown from grade row
- Unmarked classes alert with highlighted cells or badges
- Chronic absentee alert list for students below 75 percent threshold
- Filter by class and severity

### E10. Staff Attendance and Substitution Manager

- Staff clock-in log: present, absent, on leave
- Absent staff automatically flags affected periods
- Substitution panel for each uncovered period
- System suggests free-period teachers with subject match
- One-click assign auto-notifies substitute teacher through Teacher App push
- Status tracker: Pending, Assigned, Confirmed, Declined

### E11. Leave Management Dashboard

- Two tabs: Student Leaves and Staff Leaves
- Student leave table: student, class, dates, reason, type, status, reviewer
- Staff leave table: staff name, department, dates, type, status, approver
- Staff leave auto-flags timetable gaps and links to substitution manager
- Approval queue filtered by Pending
- Actions: Approve, Reject, Escalate

### E12. Attendance Reports

- Filters: date range, class, section, individual student
- Report types:
  - Daily summary
  - Weekly trend
  - Monthly aggregate
  - Chronic absentee list
- Visualizations:
  - Bar chart for daily attendance percentage
  - Heatmap for class x day
  - Trend line for term-wise movement
- Export: CSV and PDF
- Compliance format selector: CBSE, ICSE, State Board

---

## 7. Course and Syllabus Module

### E13. Grade and Subject Configuration

- Tree view: Board -> Grade -> Subject -> Sections
- Inline editing: click to edit, Enter to save
- Medium selector per subject: English, Hindi, Regional language
- Teacher mapping assigns subject teacher per section and links to timetable

### E14. Syllabus Builder

- Nested accordion: Chapter -> Topic -> Subtopic
- Each item has title, estimated periods, resource count badge, description
- Drag to reorder within and across chapters
- Bulk import by CSV or Excel
- Publish action locks syllabus and makes it visible to teachers and parents

### E15. Academic Calendar

- Full-year 12-month grid
- Blocks: Terms, Holidays, Exams, Events, PTMs
- Calendar blocks use semantic color only when meaning is attached and must include labels/icons
- Sidebar term list with editable date ranges
- Click date to add or edit event
- Calendar becomes pacing baseline for auto-distribution

### E16. Pacing Plan

- Gantt-style horizontal timeline per subject and class
- Topics distributed across working days from syllabus and calendar
- Draggable topic blocks
- Downstream topics auto-adjust after drag
- Status overlay: on track, behind by 1-3 days, behind by 4+ days
- Lag indicator with Re-plan action

### E17. Lesson Plan Review - HoD/Admin View

- Table columns: teacher, class, subject, week, plan status
- Statuses: Submitted, Under Review, Approved, Rejected
- Click to view full lesson plan detail
- Detail includes daily breakdown, topics, activities, resources
- Comment thread for HoD approval or inline feedback
- Aggregate view: percentage of teachers with plans submitted this week

### E18. Syllabus Health Dashboard

- Completion percentage heatmap
- Rows: subjects
- Columns: classes/sections
- Cells: percentage complete with status badge or accessible visual encoding
- Filter by term, teacher, department
- Lag intervention actions:
  - Flag for extra class
  - Merge topics
  - Activate speed mode
- Board compliance export for syllabus coverage per CBSE/ICSE norms

---

## 8. Timetable Module

### E19. Master Data Setup Wizard

Step-by-step flow with progress bar:

1. Classes and Sections: grade, division, student strength per section
2. Subjects and Periods: periods/week per subject per class
3. Teacher Mapping: teacher -> subjects, max periods/day/week
4. Rooms and Labs: name, capacity, type, availability windows
5. Day Structure: period slots, durations, breaks, assembly, lunch
6. Week Template: Monday-Saturday structure, half-day flags

Each step uses form/table validation. Next remains disabled until required fields are complete.

### E20. Constraint Configuration

- Three tabs: Hard Constraints, Soft Constraints, Special Constraints
- Hard constraints: no teacher clashes, no room conflicts
- Soft constraints: no back-to-back same subject, teacher AM/PM preferences
- Soft constraints include toggle and priority weight slider
- Special constraints: lab slots, PT, Library, Art blocks, shared resources
- Teacher preferences panel: free-period requests, preferred time blocks
- Workload balance: max periods/day and max periods/week sliders per teacher

### E21. Timetable Generator

- Generate Timetable primary CTA
- Processing state uses skeleton or progress feedback
- Results grid: rows = classes and sections, columns = periods and days
- Conflict cells use semantic danger badge/tooltips
- Tooltip example: teacher double-booked in a period
- Manual editor with drag-drop periods in grid
- Live conflict warning sidebar
- Version dropdown to compare generated versions and view diff
- Finalize sends to HoD review

### E22. Timetable Approval Workflow

- HoD view: department timetable grid
- HoD actions: Approve, Comment, Request Change per section
- Principal view: full school timetable with department approvals aggregated
- Lock and Publish action for final sign-off
- Publish pushes timetable to Teacher Apps and Parent Apps
- Version history: date, publisher, change summary

### E23. Disruption Handling

- Ad-hoc change form
- Change types: extra class, event, exam reschedule
- Affected classes selector
- New schedule selector
- Impact preview shows affected teachers, parents, classes, rooms
- Confirm action auto-notifies all affected users
- Change log with timestamped audit trail

---

## 9. Exam Module

### E24. Exam Configuration

- Exam type cards: Unit Test, Mid-term, Final, Board, Practical
- Click card to open config panel
- Config fields: max marks, pass percentage, grade bands, weightage
- Editable grade-band table
- Assessment pattern tabs: CCE, Formative, Summative, Co-Scholastic
- Promotion rules builder: pass criteria matrix, grace marks, compartment rules
- Co-Scholastic setup: activities, attitudes, values, grading scale

### E25. Syllabus Scope Mapper

- Per exam checkbox tree of chapters/topics from syllabus
- Auto-calculates coverage percentage versus full syllabus
- Progress ring or progress bar showing exam coverage

### E26. Exam Schedule Builder

- Calendar-based drag-and-drop
- Drag exam onto date
- Per entry: subject, class, time, duration, room
- Auto-conflict detection:
  - Same subject twice in a day
  - Room double-booked
  - Teacher overload
- Schedule summary table: date, subject, class, room, invigilator
- Sortable columns

### E27. Hall Ticket and Invigilation

- Hall ticket template with student photo, exam details, seat number, school branding
- Bulk generate hall tickets
- Digital distribution to Parent App
- Print batch support
- Invigilation roster: exam slot x room x assigned teacher
- Auto-assign with manual override
- Balance duty distribution

### E28. Marks Pipeline

- Table columns: subject, class, teacher, marks entry status
- Statuses: Not Started, In Progress, Submitted, Under Review, Locked
- Click subject to view student-wise marks table
- Admin view includes HoD review layer
- Validation layer:
  - Range check
  - Outlier flag
  - Class-average check
- Correction window countdown per subject
- Lock Marks action requires Principal sign-off
- Locked state uses lock icon, label, timestamp, and locked semantic color

### E29. Report Card Generator

- Template selector by board: CBSE, ICSE, State Board
- Live preview with populated student data:
  - Name
  - Marks
  - Grades
  - Rank
  - Attendance percentage
  - Co-scholastic grades
  - Teacher remarks
  - Principal signature placeholder
  - School stamp
- Bulk generate PDF export batch
- Delivery pushes report card to Parent App
- Archive generated report card in student profile

### E30. Exam Analytics

- Class level: average marks, distribution histogram, top 5 students, bottom 5 students
- Subject level: pass percentage, average, highest, lowest, bar chart across subjects
- Student level: individual trend line across terms
- At-risk list: failing students and declining trend
- Trigger Remedial action auto-schedules extra class
- Recheck request queue:
  - Parent-raised requests
  - Teacher review decision
  - Audit trail

---

## 10. Fee Management Module - ERP Only

### E31. Fee Structure Setup

- Grade-wise fee structure table
- Components: Tuition, Transport, Lab, Activities, and configurable extras
- Fields: amount and frequency
- Frequencies: monthly, quarterly, annual
- Concession and scholarship rules: criteria, percentage discount, auto-apply
- Late fee configuration: grace period, penalty percentage

### E32. Invoice and Payment Tracking

- Bulk invoice generation by grade, class, or section
- Student-wise ledger: invoices, payments, balance
- Payment modes:
  - Online gateway reconciliation
  - Cash
  - Cheque
  - Bank transfer
- Defaulter list filterable by grade, overdue days, amount
- Receipt generation automatically on payment
- Receipt download

### E33. Financial Reports

- Collection dashboard: daily, weekly, monthly collection versus target
- Outstanding report: total dues and aging analysis
- Aging buckets: 30, 60, 90+ days
- Fee type breakdown chart by component
- Export: Excel and PDF for auditors

---

## 11. HR and Payroll Module - ERP Only

### E34. Staff Management

- Staff directory table with photo, name, designation, department, subjects, contact
- Staff profile detail:
  - Personal information
  - Qualifications
  - Employment history
  - Documents
- Leave balance management by type and year

### E35. Payroll

- Salary structure: basic, HRA, DA, allowances, deductions
- Monthly payslip generation
- Payroll calculation uses attendance and salary structure
- Bulk processing
- Individual payslip PDF generation
- Payslip distribution to Teacher App

---

## 12. Communication Module - ERP Only

### E36. Broadcast Manager

- Compose message
- Target audience:
  - Whole school
  - Grade
  - Class
  - Section
  - Individual
- Channel selector:
  - Push notification
  - SMS
  - Email
- Priority flag: Normal or Urgent
- Urgent circulars go as Tier 1 notifications to parents
- Delivery report: sent, delivered, read counts
- Archive of all past circulars
- Searchable history

---

## 13. Transfers Module - ERP Only

### E37. TC and Transfer

- Transfer Certificate issuance per student
- Board-specific TC format
- Incoming student search by USI lookup
- Pull complete academic history from originating school
- History verification:
  - Marks
  - Attendance
  - Conduct
  - Previous school data
- Data export as full student record package for receiving school

---

## 14. Settings Module - ERP Only

### E38. System Configuration

- Academic year start and end dates
- Active academic year selector
- School branding:
  - Logo
  - Name
  - Address
  - Approved brand tokens for generated artifacts
- Role and permissions matrix: roles x modules x actions
- Notification rules per event type and channel
- Audit log viewer:
  - User
  - Module
  - Action
  - Date
  - Timestamp

---

## 15. Data Flow Matrix - Design Implications

This matrix dictates which surface owns each action and which surfaces consume it. The UI must enforce ownership. Parent App never shows an Edit button on data it does not own.

| Event | Created In | Consumed In | Design Implication |
|---|---|---|---|
| Attendance marked | Teacher App | Parent App alert, ERP dashboard | Teacher input form; Parent read-only status; ERP aggregate table |
| Exam schedule set | ERP | Teacher App, Parent App | ERP calendar builder; Teacher read-only schedule; Parent read-only card |
| Marks entered | Teacher App | ERP review, Parent App after lock | Teacher input grid; ERP review and lock pipeline; Parent report card post-lock only |
| Leave request raised | Parent App / Teacher App | Teacher App for student leave, ERP for staff leave | Parent submit form; Teacher approval inbox; ERP admin dashboard |
| Fee invoice created | ERP | Parent App | ERP bulk generation tool; Parent outstanding balance card and pay button |
| Timetable published | ERP | Teacher App, Parent App | ERP builder and approval; Teacher personal schedule; Parent child's day view |
| Syllabus topic taught | Teacher App | Parent App daily digest, ERP report | Teacher one-tap done; Parent Today in class card; ERP completion heatmap |
| TC / transfer initiated | ERP | Parent App, receiving ERP | ERP TC generation; Parent consent and notification |

---

## 16. Interaction Patterns Across Surfaces

### 16.1 Approval Flows

- Use horizontal stepper or kanban
- Status changes use visible buttons
- Do not bury approval actions in menus

### 16.2 Bulk Actions - ERP Only

- Checkbox column
- Floating action bar at bottom
- Example: "3 selected -> Move to Shortlisted"

### 16.3 Inline Editing - ERP Only

- Double-click table cell to edit
- Escape cancels
- Enter saves
- Green checkmark animation on save is acceptable only as success semantic feedback, not decoration

### 16.4 Empty States

- Simple line-art illustration
- Clear CTA
- No cartoons
- Example: "No exams scheduled yet - Create your first exam."

### 16.5 Loading

- Use skeleton screens with shimmer
- Do not use spinners as the primary loading pattern
- Tables show skeleton rows
- Cards show skeleton blocks

### 16.6 Confirmations

- Confirm only destructive or irreversible actions
- Use warm, specific language
- Example: "This will lock marks for Class 10 Mathematics. No edits will be possible after this."
- Never use generic "Are you sure?"

### 16.7 Toasts

- ERP: bottom-right
- Mobile apps: bottom-center
- Auto-dismiss after 4 seconds
- Use semantic styling for success, error, info
- Include Undo link where applicable

### 16.8 Offline - Teacher App Only

- Gray neutral banner at top: "Offline - data will sync when connected."
- Locally queued actions show pending badge with icon and label
- Attendance marking must remain usable offline

---

## 17. What to Build First

### 17.1 Parent App MVP

Start with:

- P1. Home Dashboard
- P5. Attendance Heatmap
- P7. Fee Dashboard

These three screens cover the daily parent use case. Home answers what is happening today, attendance answers whether the child is going regularly, and fees answers whether anything is due.

### 17.2 Teacher App MVP

Start with:

- T1. Today View
- T2. Attendance Marking
- T7. Topic Marking

These three screens cover the teacher's core loop: see my day, mark attendance, mark topic done. If a teacher can do only these three things, the app is already valuable.

### 17.3 School ERP MVP

Start with:

- E1. Principal Dashboard
- ERP shell with sidebar navigation
- E9. Attendance Dashboard
- E4. Admission Pipeline

The dashboard establishes the shell and design system. Attendance and admissions are the two modules most schools want digitized first.

---

## 18. Non-Negotiable Product Rules

- Three surfaces remain independent products, not one role-switching app.
- One backend, one API layer, one database.
- Data is created once and consumed everywhere relevant.
- Parent App is a consumption surface.
- Teacher App is an input surface.
- ERP is a control surface.
- Design for the user's reality, not for superficial consistency.
- Color does not differentiate surfaces.
- Semantic color only communicates status or urgency.
- Brand accent is scarce and intentional.
- Every status is icon + label + color.
- Parent App never edits ERP-owned or Teacher-owned data.
- Teacher App never configures school-wide structures.
- ERP owns configuration, reporting, review, publishing, and audit trails.
