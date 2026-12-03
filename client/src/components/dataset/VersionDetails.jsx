export default function VersionDetails({ selectedVersion, setSelectedVersion }) {
  return (
    <>
      {selectedVersion && (
        <div className="version-details">
          <div className="panel-heading">
            <div>
              <h3>{selectedVersion.label || `Version ${selectedVersion.versionNumber}`}</h3>
              <p>Selected version details</p>
            </div>

            <button className="text-button" onClick={() => setSelectedVersion(null)}>
              Close
            </button>
          </div>

          <div className="dataset-health-grid version-summary-grid">
            <div className="dataset-health-card">
              <span>Version</span>
              <strong>V{selectedVersion.versionNumber}</strong>
            </div>

            <div className="dataset-health-card">
              <span>Rows</span>
              <strong>{selectedVersion.rowCount ?? "—"}</strong>
            </div>

            <div className="dataset-health-card">
              <span>Quality score</span>
              <strong>
                {selectedVersion.qualityScore == null
                  ? "Not assessed"
                  : `${Number(selectedVersion.qualityScore).toFixed(2)}%`}
              </strong>
            </div>

            <div className="dataset-health-card">
              <span>Missing values filled</span>
              <strong>{selectedVersion.changeSummary?.missingValuesFilled ?? 0}</strong>
            </div>

            <div className="dataset-health-card">
              <span>Duplicates removed</span>
              <strong>{selectedVersion.changeSummary?.duplicateRowsRemoved ?? 0}</strong>
            </div>

            <div className="dataset-health-card">
              <span>Created</span>
              <strong>
                {selectedVersion.createdAt
                  ? new Date(selectedVersion.createdAt).toLocaleString()
                  : "—"}
              </strong>
            </div>
          </div>

          <h4 className="version-metrics-heading">Quality dimensions for this version</h4>

          <div className="dataset-health-grid version-metric-grid">
            {[
              {
                label: "Completeness",
                value: selectedVersion.qualityMetrics?.completeness,
              },
              {
                label: "Uniqueness",
                value: selectedVersion.qualityMetrics?.uniqueness,
              },
              {
                label: "Schema validity",
                value: selectedVersion.qualityMetrics?.schemaCompliance,
              },
            ].map((metric) => (
              <div className="dataset-health-card" key={metric.label}>
                <span>{metric.label}</span>

                <strong>
                  {typeof metric.value === "number"
                    ? `${metric.value.toFixed(2)}%`
                    : "Not assessed"}
                </strong>

                <div className="health-track">
                  <div
                    style={{
                      width: `${
                        typeof metric.value === "number"
                          ? Math.min(100, Math.max(0, metric.value))
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
