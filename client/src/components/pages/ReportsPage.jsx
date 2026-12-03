import { Database, FileSpreadsheet, AlertCircle, ShieldCheck, RefreshCw } from "lucide-react";
import MetricCard from "../common/MetricCard";

export default function ReportsPage({
  averageScore,
  currentPage,
  datasetPage,
  datasetTotal,
  datasets,
  loadDatasets,
  totalIssues,
  totalRows,
}) {
  return (
    <>
      {currentPage === "reports" && (
        <section className="page-panel">
          <div className="page-title-block">
            <p className="eyebrow">WORKSPACE ANALYTICS</p>
            <h1>Reports</h1>
            <p className="subtitle">A concise view of dataset quality across your workspace.</p>
          </div>
          <div className="metrics-grid report-metrics">
            <MetricCard
              title="Datasets"
              value={datasetTotal.toLocaleString()}
              note="Uploaded to this workspace"
              icon={<Database />}
            />
            <MetricCard
              title="Records analysed"
              value={totalRows.toLocaleString()}
              note="Across the loaded datasets"
              icon={<FileSpreadsheet />}
            />
            <MetricCard
              title="Quality issues"
              value={totalIssues.toLocaleString()}
              note="Detected across loaded datasets"
              icon={<AlertCircle />}
            />
            <MetricCard
              title="Average quality"
              value={`${averageScore}%`}
              note="Average dataset score"
              icon={<ShieldCheck />}
            />
          </div>
          <div className="panel report-panel">
            <div className="panel-heading">
              <div>
                <h2>Dataset quality report</h2>
                <p>Compare quality scores and detected issues.</p>
              </div>
              <button className="text-button" onClick={() => loadDatasets(datasetPage)}>
                <RefreshCw size={15} /> Refresh
              </button>
            </div>
            <div className="report-list">
              {datasets.map((item) => {
                const score = Math.max(0, Math.min(100, Number(item.qualityScore) || 0));
                const issues =
                  (item.issueSummary?.missingValues || 0) +
                  (item.issueSummary?.duplicateRows || 0) +
                  (item.issueSummary?.invalidValues || 0);
                return (
                  <div className="report-item" key={item._id}>
                    <div className="report-item-heading">
                      <strong>{item.name}</strong>
                      <span>
                        {score.toFixed(1)}% · {issues.toLocaleString()} issues
                      </span>
                    </div>
                    <div className="report-track">
                      <div style={{ width: `${score}%` }} />
                    </div>
                  </div>
                );
              })}
              {!datasets.length && (
                <p className="empty-state">Upload a dataset to generate your first report.</p>
              )}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
