import { TrendingUp } from "lucide-react";

export default function DashboardInsights({ datasets }) {
  return (
    <section className="dashboard-insights">
      <div className="panel quality-trends-panel">
        <div className="panel-heading">
          <div>
            <h2>Dataset quality at a glance</h2>
            <p>Compare the latest quality scores in your workspace.</p>
          </div>
          <TrendingUp size={19} className="muted-icon" />
        </div>
        <div className="quality-bars">
          {datasets.slice(0, 6).map((item) => {
            const score = Math.max(0, Math.min(100, Number(item.qualityScore) || 0));
            return (
              <div className="quality-bar-row" key={item._id}>
                <span title={item.name}>{item.name}</span>
                <div className="report-track">
                  <div style={{ width: `${score}%` }} />
                </div>
                <strong>{score.toFixed(1)}%</strong>
              </div>
            );
          })}
          {!datasets.length && <p className="empty-state">Your dataset quality comparison will appear here after you upload a CSV.</p>}
        </div>
      </div>
    </section>
  );
}
