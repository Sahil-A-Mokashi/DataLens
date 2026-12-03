import { ChevronDown, AlertCircle, CheckCircle2, Users } from "lucide-react";

export default function QualityOverview({
  averageScore,
  datasetTotal,
  highQualityCount,
  totalIssues,
  user,
}) {
  return (
    <div className="right-column">
      <div className="panel overview-panel" id="quality">
        <div className="panel-heading">
          <div>
            <h2>Quality overview</h2>
            <p>Workspace health at a glance.</p>
          </div>
          <ChevronDown size={17} className="muted-icon" />
        </div>

        <div className="quality-ring" style={{ "--score": `${averageScore}%` }}>
          <div className="ring-inner">
            <strong>{averageScore}%</strong>
            <span>Average score</span>
          </div>
        </div>

        <div className="overview-footer">
          <span>
            <span className="legend-dot" />
            Overall dataset quality
          </span>
          <strong>{datasetTotal} datasets</strong>
        </div>
      </div>

      <div className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <h2>Quick insights</h2>
            <p>Current workspace summary.</p>
          </div>
        </div>

        <div className="insight-row">
          <div className="insight-icon warning">
            <AlertCircle size={18} />
          </div>
          <div>
            <strong>{totalIssues} quality issues</strong>
            <span>Across the loaded datasets</span>
          </div>
        </div>

        <div className="insight-row">
          <div className="insight-icon success">
            <CheckCircle2 size={18} />
          </div>
          <div>
            <strong>{highQualityCount} high-quality datasets</strong>
            <span>Scoring 95% or above</span>
          </div>
        </div>

        <div className="insight-row">
          <div className="insight-icon neutral">
            <Users size={18} />
          </div>
          <div>
            <strong>{user?.name || "Workspace user"}</strong>
            <span>Authenticated workspace</span>
          </div>
        </div>
      </div>
    </div>
  );
}
