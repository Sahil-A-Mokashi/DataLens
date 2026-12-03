import { ChevronDown } from "lucide-react";
import QualityDistribution from "./QualityDistribution";

export default function QualityOverview({ averageScore, datasetTotal, datasets }) {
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

      <QualityDistribution datasets={datasets} />
    </div>
  );
}
