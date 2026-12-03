import { ChevronDown } from "lucide-react";
import IssueRowsTable from "../issues/IssueRowsTable";
import OutlierControls from "./OutlierControls";

export default function OutlierExplorer({
  cleaningPreview,
  datasetColumns,
  getPaginatedRows,
  getRecordForRow,
  issueViewAllRows,
  outlierExcludedRows,
  outlierSectionOpen,
  outlierStrategies,
  renderPagination,
  selectedDataset,
  selectedIssueColumn,
  setIssueColumn,
  setIssueViewAllRows,
  setOutlierExcludedRows,
  setOutlierSectionOpen,
  setOutlierStrategies,
}) {
  return (
    <div className="column-cleaning-section">
      <button
        className="section-toggle"
        type="button"
        onClick={() => setOutlierSectionOpen((value) => !value)}
        aria-expanded={outlierSectionOpen}
      >
        <span>
          <h3>Outlier Treatment</h3>
          <small>{cleaningPreview.totalOutliers || 0} detected outliers</small>
        </span>

        <ChevronDown
          className={outlierSectionOpen ? "section-chevron open" : "section-chevron"}
          size={18}
        />
      </button>

      {outlierSectionOpen && (
        <>
          <p>
            Review outliers column by column. Adjust lower and upper constraints independently.
            Flagged rows are highlighted; exclude legitimate observations from treatment.
          </p>

          {(cleaningPreview.outlierColumns || []).length > 0 ? (
            <div className="issue-workspace">
              <div className="issue-column-list">
                {cleaningPreview.outlierColumns.map((item) => (
                  <button
                    type="button"
                    key={item.column}
                    className={`issue-column-button ${
                      selectedIssueColumn.outlier === item.column ? "active" : ""
                    }`}
                    onClick={() => setIssueColumn("outlier", item.column)}
                  >
                    <strong>{item.column}</strong>
                    <span>{item.outlierCount || 0} outliers</span>
                  </button>
                ))}
              </div>

              {(() => {
                const item =
                  cleaningPreview.outlierColumns.find(
                    (row) => row.column === selectedIssueColumn.outlier,
                  ) || cleaningPreview.outlierColumns[0];

                const strategy = outlierStrategies[item.column] || {
                  method: "keep",
                  value: "",
                  lowerBound: item.lowerBound,
                  upperBound: item.upperBound,
                };

                const excluded = outlierExcludedRows[item.column] || [];

                const flagged = item.outliers || [];

                const allRows = (selectedDataset.records || []).map((record, index) => {
                  const outlier = flagged.find((row) => row.row === index + 2);

                  return {
                    row: index + 2,
                    value: record[item.column],
                    direction: outlier?.direction || "",
                    outlier: Boolean(outlier),
                  };
                });

                const rowsToDisplay = issueViewAllRows.outlier
                  ? allRows
                  : flagged.map((row) => ({
                      ...row,
                      outlier: true,
                    }));

                const pagination = getPaginatedRows(rowsToDisplay, "outlier");

                return (
                  <div className="issue-detail-panel">
                    <div className="issue-detail-heading">
                      <div>
                        <h4>{item.column}</h4>
                        <p>
                          {flagged.length} flagged values · {excluded.length} excluded
                        </p>
                      </div>

                      <label className="inline-check">
                        <input
                          type="checkbox"
                          checked={issueViewAllRows.outlier}
                          onChange={(event) =>
                            setIssueViewAllRows((previous) => ({
                              ...previous,
                              outlier: event.target.checked,
                            }))
                          }
                        />
                        Show all rows
                      </label>
                    </div>

                    <OutlierControls
                      item={item}
                      setOutlierStrategies={setOutlierStrategies}
                      strategy={strategy}
                    />

                    <IssueRowsTable
                      variant="outlier"
                      columns={datasetColumns}
                      rows={pagination.rows}
                      issueColumn={item.column}
                      excluded={excluded}
                      getRecord={getRecordForRow}
                      onToggle={(row, checked) =>
                        setOutlierExcludedRows((previous) => ({
                          ...previous,
                          [item.column]: checked
                            ? [...excluded, row]
                            : excluded.filter((value) => value !== row),
                        }))
                      }
                    />

                    {renderPagination("outlier", pagination)}
                  </div>
                );
              })()}
            </div>
          ) : (
            <p>No outliers detected.</p>
          )}
        </>
      )}
    </div>
  );
}
