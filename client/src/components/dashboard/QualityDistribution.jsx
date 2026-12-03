import { BarChart3 } from "lucide-react";

const BANDS = [
  { label: "High (95%+)", test: (s) => s >= 95, color: "#22a06b" },
  { label: "Medium (80–95%)", test: (s) => s >= 80 && s < 95, color: "#e5a000" },
  { label: "Low (<80%)", test: (s) => s < 80, color: "#d64545" },
];

/** Shows how many datasets fall in each quality-score band. */
export default function QualityDistribution({ datasets }) {
  const scores = datasets.map((item) => Number(item.qualityScore) || 0);
  const total = scores.length || 1;

  return (
    <div className="panel distribution-panel">
      <div className="panel-heading">
        <div>
          <h2>Quality distribution</h2>
          <p>Datasets by quality score band.</p>
        </div>
        <BarChart3 size={18} className="muted-icon" />
      </div>
      {BANDS.map(({ label, test, color }) => {
        const count = scores.filter(test).length;
        return (
          <div className="distribution-row" key={label}>
            <span>{label}</span>
            <div className="report-track">
              <div style={{ width: `${(count / total) * 100}%`, background: color }} />
            </div>
            <strong>{count}</strong>
          </div>
        );
      })}
    </div>
  );
}
