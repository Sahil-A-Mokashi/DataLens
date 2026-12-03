import { TrendingUp, Lightbulb, ArrowUpRight } from "lucide-react";

export default function DashboardInsights({
  datasets,
  highQualityCount,
  navigateToSection,
  totalIssues,
}) {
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
          {!datasets.length && (
            <p className="empty-state">
              Your dataset quality comparison will appear here after you upload a CSV.
            </p>
          )}
        </div>
      </div>
      <div className="panel recommendations-panel">
        <div className="panel-heading">
          <div>
            <h2>Suggested next steps</h2>
            <p>Guidance based on your current workspace.</p>
          </div>
          <Lightbulb size={19} className="muted-icon" />
        </div>
        {datasets.length === 0 ? (
          <p className="suggestion-item">Upload your first CSV to start profiling data quality.</p>
        ) : (
          <>
            {totalIssues > 0 && (
              <p className="suggestion-item">
                <strong>Review detected issues.</strong> Your loaded datasets contain{" "}
                {totalIssues.toLocaleString()} quality issues. Open a dataset to inspect and treat
                them.
              </p>
            )}
            {highQualityCount < datasets.length && (
              <p className="suggestion-item">
                <strong>Prioritise lower-scoring datasets.</strong> Start with the dataset with the
                lowest quality score.
              </p>
            )}
            {highQualityCount === datasets.length && (
              <p className="suggestion-item">
                <strong>Great work.</strong> All loaded datasets currently score at least 95%.
              </p>
            )}
          </>
        )}
        <button className="text-button" type="button" onClick={() => navigateToSection("datasets")}>
          Review datasets <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}
