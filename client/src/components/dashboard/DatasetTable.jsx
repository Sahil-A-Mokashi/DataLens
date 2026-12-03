import { FileSpreadsheet } from "lucide-react";

export default function DatasetTable({
  deleteSelectedDataset,
  deletingDataset,
  filteredDatasets,
  getStatus,
  loading,
  openCleaningPreview,
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>DATASET</th>
            <th>ROWS</th>
            <th>ISSUES</th>
            <th>QUALITY SCORE</th>
            <th>STATUS</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {loading && (
            <tr>
              <td colSpan="6" className="empty-state">
                Loading datasets...
              </td>
            </tr>
          )}

          {!loading &&
            filteredDatasets.map((dataset) => {
              const issues =
                (dataset.issueSummary?.missingValues || 0) +
                (dataset.issueSummary?.duplicateRows || 0) +
                (dataset.issueSummary?.invalidValues || 0);

              const score = Number(dataset.qualityScore) || 0;

              const status = getStatus(score);

              return (
                <tr key={dataset._id}>
                  <td>
                    <div className="dataset-name">
                      <div className="table-file-icon">
                        <FileSpreadsheet size={17} />
                      </div>

                      <div>
                        <strong>{dataset.name}</strong>

                        <span className="dataset-date">
                          {dataset.createdAt
                            ? new Date(dataset.createdAt).toLocaleDateString()
                            : "Date unavailable"}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td>{(dataset.rowCount || 0).toLocaleString()}</td>

                  <td>
                    <span className={issues ? "issue-count" : "clean-count"}>{issues}</span>
                  </td>

                  <td>
                    <div className="score-cell">
                      <div className="score-track">
                        <div
                          className="score-fill"
                          style={{
                            width: `${Math.min(100, Math.max(0, score))}%`,
                          }}
                        />
                      </div>

                      <strong>{score.toFixed(1)}%</strong>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`status-pill ${
                        status === "Excellent" ? "excellent" : status === "Good" ? "good" : "review"
                      }`}
                    >
                      {status}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button className="text-button" onClick={() => openCleaningPreview(dataset)}>
                        Review
                      </button>

                      <button
                        className="text-button danger-text"
                        onClick={() => deleteSelectedDataset(dataset)}
                        disabled={deletingDataset}
                        title="Delete dataset and all versions"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

          {!loading && filteredDatasets.length === 0 && (
            <tr>
              <td colSpan="6" className="empty-state">
                No datasets found. Upload a CSV to get started.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
