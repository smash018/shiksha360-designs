# Staff UI Kit

The Staff/Admin dashboard — utility-driven, dense-but-organized, designed for keyboard-first workflows during a school day.

## Files
- `index.html` — full Staff dashboard
- `StaffDashboard.jsx` — page-specific components

## Components
- **PeriodBar** — horizontal scroller for today's periods; current period highlighted
- **AttendanceGrid** — tap-cycle grid (present → absent → late); live counts in header; bulk actions
- **GradingMatrix** — spreadsheet-style grade entry with auto-total + keyboard navigation
- **Workflows** — leave requests, items to grade, circulars needing sign-off
- **QuickActions** — 2×2 grid of common new-task entry points

## Surface
The page background uses `--paper-craft` (`#f6f5f0`).

## Interaction notes
- Attendance: each student tile is clickable and cycles its state. Live counts in the header update in real time.
- Gradebook: each cell is a focusable input. On focus, it lifts with `--accent-soft` background and `--accent-ink` border.
