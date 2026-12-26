import { Logo } from "./ui";

function Plate({ y, lime = false }: { y: number; lime?: boolean }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d="M50 140V161Q50 169 65 177L254 272Q270 280 286 272L475 177Q490 169 490 161V140Z" fill={lime ? "#8dcc00" : "#111"} />
      <path d="M270 277Q278 277 286 272L475 177Q490 169 490 161V140L270 240Z" fill={lime ? "#a3eb00" : "#343434"} />
      <path d="M65 128L254 33Q270 25 286 33L475 128Q505 143 475 158L286 253Q270 261 254 253L65 158Q35 143 65 128Z" fill={lime ? "var(--accent)" : "#191919"} />
    </g>
  );
}

export function HeroVisual() {
  return (
    <svg viewBox="0 0 540 500" className="system-art" aria-hidden="true">
      <g stroke="#aaa8a1" strokeWidth=".85" fill="none">
        <path d="M50 47V453M490 47V453M270 10V490M13 161L527 419M13 419L527 161" strokeDasharray="4 5" />
        <path d="M41 47H59M50 38V56M481 47H499M490 38V56M41 453H59M50 444V462M481 453H499M490 444V462" stroke="#111" strokeWidth="1.5" />
      </g>
      <Plate y={188} />
      <Plate y={98} lime />
      <g className="upper-plate">
        <Plate y={8} />
        <rect x="-88" y="-30" width="176" height="60" rx="30" fill="var(--accent)" transform="translate(270 151) matrix(1 -.5 1 .5 0 0)" />
      </g>
    </svg>
  );
}

export function BrandVisual() {
  return (
    <div className="brand-visual" aria-hidden="true">
      <div className="brand-visual-mark"><Logo /></div>
    </div>
  );
}

export function ProjectVisual({
  kind,
  large = false,
}: {
  kind: string;
  large?: boolean;
}) {
  const light = kind === "reporting";
  return (
    <div
      className={`project-visual ${kind} ${large ? "large" : ""}`}
      aria-hidden="true"
    >
      <div className="dashboard">
        <aside className="dashboard-sidebar">
          <b>
            aw<span>—</span>re
          </b>
          {Array.from({ length: 7 }, (_, i) => (
            <div key={i}>
              <i />
              <span style={{ width: `${30 + (i % 3) * 10}%` }} />
            </div>
          ))}
        </aside>
        <div className="dashboard-main">
          <div className="dashboard-top">
            <span>
              {kind === "reporting"
                ? "Reporting overview"
                : kind === "sales"
                  ? "Field operations"
                  : "Market intelligence"}
            </span>
            <i />
            <i />
          </div>
          <div className="dashboard-title">
            {kind === "reporting"
              ? "A clearer view of your business."
              : kind === "sales"
                ? "Your team. Connected."
                : "Data into perspective."}
          </div>
          <div className="dashboard-stats">
            {["Overview", "Activity", "Reports"].map((x, i) => (
              <div key={x}>
                <small>{x}</small>
                <div
                  className="metric-line"
                  style={{ width: `${50 + i * 15}%` }}
                />
                <svg viewBox="0 0 100 20">
                  <path
                    d={`M0 18 12 ${12 + i * 2} 25 15 40 ${5 + i * 2} 54 9 66 4 80 8 100 0`}
                    fill="none"
                    stroke={light ? "#4d75d7" : "#b6ff3b"}
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            ))}
          </div>
          <div className="dashboard-charts">
            <div>
              <small>
                {kind === "market" ? "Market analysis" : "Activity overview"}
              </small>
              <div className="bar-chart">
                {[28, 40, 33, 60, 48, 73, 57, 82, 67, 95, 78, 100].map(
                  (v, i) => (
                    <i key={i} style={{ height: `${v}%` }} />
                  ),
                )}
              </div>
            </div>
            <div>
              <small>Distribution</small>
              <div className="donut" />
            </div>
          </div>
          <div className="dashboard-table">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i}>
                <i />
                <span />
                <span />
                <em />
              </div>
            ))}
          </div>
        </div>
      </div>
      {kind === "sales" && (
        <div className="mobile-dashboard">
          <div className="phone-notch" />
          <small>Field overview</small>
          <b>Good morning.</b>
          <div className="phone-map">
            <span />
            <span />
            <span />
          </div>
          {[1, 2, 3].map((n) => (
            <div className="phone-row" key={n}>
              <i />
              <span />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
