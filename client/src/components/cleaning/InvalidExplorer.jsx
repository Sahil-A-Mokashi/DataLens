import { ChevronDown } from "lucide-react";
import IssueRowsTable from "../issues/IssueRowsTable";
import InvalidControls from "./InvalidControls";

export default function InvalidExplorer({
  cleaningPreview,
  datasetColumns,
  getPaginatedRows,
  getRecordForRow,
  invalidExcludedRows,
  invalidSectionOpen,
  invalidStrategies,
  issueViewAllRows,
  renderPagination,
  selectedDataset,
  selectedIssueColumn,
  setInvalidExcludedRows,
  setInvalidSectionOpen,
  setInvalidStrategies,
  setIssueColumn,
  setIssueViewAllRows,
}) {
  return (
    <div className="column-cleaning-section">
      <button
        className="section-toggle"
        type="button"
        onClick={() => setInvalidSectionOpen((value) => !value)}
        aria-expanded={invalidSectionOpen}
      >
        <span>
          <h3>Invalid Value Treatment</h3>
          <small>
            {(cleaningPreview.schemaColumns || []).reduce(
              (sum, item) => sum + (item.mismatchCount || 0),
              0,
            )}{" "}
            detected type mismatches
          </small>
        </span>

        <ChevronDown
          className={invalidSectionOpen ? "section-chevron open" : "section-chevron"}
          size={18}
        />
      </button>

      {invalidSectionOpen && (
        <>
          <p>
            Select a column to inspect its invalid values. Flagged rows are highlighted. You can
            exclude individual rows from treatment.
          </p>

          {(cleaningPreview.schemaColumns || []).length > 0 ? (
            <div className="issue-workspace">
              <div className="issue-column-list">
                {cleaningPreview.schemaColumns.map((item) => (
                  <button
                    type="button"
                    key={item.column}
                    className={`issue-column-button ${
                      selectedIssueColumn.invalid === item.column ? "active" : ""
                    }`}
                    onClick={() => setIssueColumn("invalid", item.column)}
                  >
                    <strong>{item.column}</strong>
                    <span>{item.mismatchCount || 0} invalid</span>
                  </button>
                ))}
              </div>

              {(() => {
                const item =
                  cleaningPreview.schemaColumns.find(
                    (row) => row.column === selectedIssueColumn.invalid,
                  ) || cleaningPreview.schemaColumns[0];

                const strategy = invalidStrategies[item.column] || {
                  method: "keep",
                  expectedType: item.inferredType || "",
                  value: "",
                };

                const excluded = invalidExcludedRows[item.column] || [];

                const invalidRows = item.mismatches || [];

                const allRows = (selectedDataset.records || []).map((record, index) => {
                  const mismatch = invalidRows.find((row) => row.row === index + 2);

                  return {
                    row: index + 2,
                    value: record[item.column],
                    detectedType: mismatch?.detectedType || "—",
                    expectedType: mismatch?.expectedType || strategy.expectedType,
                    invalid: Boolean(mismatch),
                  };
                });

                const rowsToDisplay = issueViewAllRows.invalid
                  ? allRows
                  : invalidRows.map((row) => ({
                      ...row,
                      invalid: true,
                    }));

                const pagination = getPaginatedRows(rowsToDisplay, "invalid");

                return (
                  <div className="issue-detail-panel">
                    <div className="issue-detail-heading">
                      <div>
                        <h4>{item.column}</h4>
                        <p>
                          {invalidRows.length} mismatched values · {excluded.length} excluded
                        </p>
                      </div>

                      <label className="inline-check">
                        <input
                          type="checkbox"
                          checked={issueViewAllRows.invalid}
                          onChange={(event) =>
                            setIssueViewAllRows((previous) => ({
                              ...previous,
                              invalid: event.target.checked,
                            }))
                          }
                        />
                        Show all rows
                      </label>
                    </div>

                    <InvalidControls
                      item={item}
                      setInvalidStrategies={setInvalidStrategies}
                      strategy={strategy}
                    />

                    <IssueRowsTable
                      variant="invalid"
                      columns={datasetColumns}
                      rows={pagination.rows}
                      issueColumn={item.column}
                      excluded={excluded}
                      getRecord={getRecordForRow}
                      expectedFallback={strategy.expectedType}
                      onToggle={(row, checked) =>
                        setInvalidExcludedRows((previous) => ({
                          ...previous,
                          [item.column]: checked
                            ? [...excluded, row]
                            : excluded.filter((value) => value !== row),
                        }))
                      }
                    />

                    {renderPagination("invalid", pagination)}
                  </div>
                );
              })()}
            </div>
          ) : (
            <p>No schema mismatches detected.</p>
          )}
        </>
      )}
    </div>
  );
}
