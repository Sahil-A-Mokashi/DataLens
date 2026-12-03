export default function DatasetHealth({ consistentDatasetScore, datasetMetrics, selectedDataset }) {
  return (
    <div className="dataset-health-section">
      <div className="dataset-health-heading">
        <div>
          <p className="eyebrow">DATASET HEALTH</p>
          <h3>Current quality assessment</h3>
          <p>Measured quality indicators for this dataset.</p>
        </div>

        <div className="dataset-health-score">
          <strong>
            {consistentDatasetScore == null
              ? "Not assessed"
              : `${consistentDatasetScore.toFixed(2)}%`}
          </strong>
          <span>Overall quality</span>
        </div>
      </div>

      <div className="dataset-health-grid">
        <div className="dataset-health-card">
          <span>Completeness</span>
          <strong>
            {datasetMetrics.completeness == null
              ? "Not assessed"
              : `${datasetMetrics.completeness.toFixed(2)}%`}
          </strong>
          <div className="health-track">
            <div
              style={{
                width: `${datasetMetrics.completeness ?? 0}%`,
              }}
            />
          </div>
        </div>

        <div className="dataset-health-card">
          <span>Uniqueness</span>
          <strong>
            {datasetMetrics.uniqueness == null
              ? "Not assessed"
              : `${datasetMetrics.uniqueness.toFixed(2)}%`}
          </strong>
          <div className="health-track">
            <div
              style={{
                width: `${datasetMetrics.uniqueness ?? 0}%`,
              }}
            />
          </div>
        </div>

        <div className="dataset-health-card">
          <span>Schema validity</span>
          <strong>
            {datasetMetrics.schemaValidity == null
              ? "Not assessed"
              : `${datasetMetrics.schemaValidity.toFixed(2)}%`}
          </strong>
          <div className="health-track">
            <div
              style={{
                width: `${datasetMetrics.schemaValidity ?? 0}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="dataset-health-grid readiness-grid">
        <div className="dataset-health-card">
          <span>ML readiness estimate</span>
          <strong>
            {typeof selectedDataset.mlReadiness?.score === "number"
              ? `${selectedDataset.mlReadiness.score.toFixed(2)}%`
              : "Not assessed"}
          </strong>
        </div>

        <div className="dataset-health-card">
          <span>Potential readiness</span>
          <strong>
            {typeof selectedDataset.mlReadiness?.potentialScore === "number"
              ? `${selectedDataset.mlReadiness.potentialScore.toFixed(2)}%`
              : "Not assessed"}
          </strong>
        </div>

        <div className="dataset-health-card">
          <span>Improvement opportunity</span>
          <strong>
            {typeof selectedDataset.mlReadiness?.improvementOpportunity === "number"
              ? `${selectedDataset.mlReadiness.improvementOpportunity.toFixed(2)}%`
              : "Not assessed"}
          </strong>
        </div>
      </div>

      <p className="muted-copy">
        ML readiness is an estimate based on dataset quality indicators. It does not represent a
        trained or evaluated machine learning model.
      </p>
    </div>
  );
}
