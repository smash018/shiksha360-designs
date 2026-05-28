// =================================================================
// App — design canvas mounting 9 screens across 3 surfaces
// =================================================================

const ScreenPanel = ({ children, w, h, scrollable = false }) => (
  <div style={{
    width: w, height: h, background: 'var(--n0)', overflow: 'hidden', position: 'relative',
    fontFamily: 'var(--f-body)', color: 'var(--n900)',
  }}>
    <div style={{ width: '100%', height: '100%', overflowY: scrollable ? 'auto' : 'hidden', overflowX: 'hidden' }}>
      {children}
    </div>
  </div>
);

// Mobile screens inside iOS frame
const Mobile = ({ children, dark = false }) => (
  <IOSDevice width={390} height={844} dark={dark}>
    <div style={{ width: '100%', height: '100%', overflowY: 'auto', overflowX: 'hidden', background: 'var(--n50)' }}>
      {children}
    </div>
  </IOSDevice>
);

const App = () => (
  <DesignCanvas>
    {/* ===== PARENT APP ===== */}
    <DCSection id="parent" title="Surface A — Parent App"
      subtitle="Mobile · 4px radius · consumption-first · `What does my child's day look like today?`">
      <DCArtboard id="p1" label="P1 · Home Dashboard" width={420} height={900}>
        <Mobile><ParentHome/></Mobile>
      </DCArtboard>
      <DCArtboard id="p5" label="P5 · Attendance Heatmap" width={420} height={900}>
        <Mobile><ParentAttendance/></Mobile>
      </DCArtboard>
      <DCArtboard id="p7" label="P7 · Fee Dashboard" width={420} height={900}>
        <Mobile><ParentFees/></Mobile>
      </DCArtboard>
    </DCSection>

    {/* ===== TEACHER APP ===== */}
    <DCSection id="teacher" title="Surface B — Teacher App"
      subtitle="Mobile · 3px radius · POS-like input surface · 2 taps · 60 seconds · NeoPop-style plunk CTAs">
      <DCArtboard id="t1" label="T1 · Today (anchor)" width={420} height={900}>
        <Mobile><TeacherToday/></Mobile>
      </DCArtboard>
      <DCArtboard id="t2" label="T2 · Attendance Marking" width={420} height={900}>
        <Mobile><TeacherAttendance/></Mobile>
      </DCArtboard>
      <DCArtboard id="t7" label="T7 · Topic Tracker" width={420} height={900}>
        <Mobile><TeacherTopics/></Mobile>
      </DCArtboard>
    </DCSection>

    {/* ===== ERP ===== */}
    <DCSection id="erp" title="Surface C — School ERP"
      subtitle="Desktop · 2px radius · Bloomberg-meets-Scandinavian control surface · dense, sortable, multi-column">
      <DCArtboard id="e1" label="E1 · Principal Dashboard" width={1440} height={900}>
        <ScreenPanel w={1440} h={900}><ErpPrincipal/></ScreenPanel>
      </DCArtboard>
      <DCArtboard id="e9" label="E9 · Attendance Dashboard" width={1440} height={900}>
        <ScreenPanel w={1440} h={900}><ErpAttendance/></ScreenPanel>
      </DCArtboard>
      <DCArtboard id="e4" label="E4 · Admission Pipeline" width={1440} height={900}>
        <ScreenPanel w={1440} h={900}><ErpAdmissions/></ScreenPanel>
      </DCArtboard>
    </DCSection>

    <DCPostIt x={60} y={60} w={300}>
      <strong>Shiksha360 MVP</strong> — 9 screens across 3 surfaces.<br/><br/>
      <em>Same brand, same tokens, three different densities.</em> Click any artboard to focus. Pan / zoom the canvas with trackpad gestures.<br/><br/>
      <span style={{ color: 'var(--n500)', fontSize: 11 }}>NeoPop "plunk" buttons appear on hero CTAs only — Pay Now, Submit Attendance, Approve.</span>
    </DCPostIt>
  </DesignCanvas>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
