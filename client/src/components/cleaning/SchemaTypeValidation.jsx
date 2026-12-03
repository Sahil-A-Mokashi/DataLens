import { EXPECTED_TYPES } from "../../constants";

export default function SchemaTypeValidation({
  getRecordForRow,
  schemaLoading,
  schemaMismatchPages,
  schemaResults,
  schemaSelections,
  selectedDataset,
  setSchemaMismatchPages,
  setSchemaResults,
  setSchemaSelections,
  validateSchema,
}) {
  return (
    <div className="schema-validation-list">
      {(selectedDataset.profile || []).map((profile) => {
        const column = profile.column;
        const inferredType = profile.inferredType;

        const currentType =
          schemaSelections[column] ?? (EXPECTED_TYPES.includes(inferredType) ? inferredType : "");

        const result = schemaResults[column];
        const isLoading = schemaLoading[column];

        return (
          <div className="schema-validation-card" key={column}>
            <div className="schema-column-heading">
              <strong>{column}</strong>
              <span>Automatically detected: {inferredType}</span>
            </div>

            <div className="schema-controls">
              <label>
                Expected data type
                <select
                  value={currentType}
                  onChange={(event) => {
                    setSchemaSelections((previous) => ({
                      ...previous,
                      [column]: event.target.value,
                    }));

                    setSchemaResults((previous) => ({
                      ...previous,
                      [column]: null,
                    }));
                  }}
                >
                  <option value="">Select expected type</option>
                  <option value="numeric">Numeric</option>
                  <option value="categorical">Text / Categorical</option>
                  <option value="boolean">Boolean</option>
                  <option value="date">Date</option>
                </select>
              </label>

              <button
                className="secondary-button"
                disabled={!currentType || isLoading}
                onClick={() => validateSchema(column)}
              >
                {isLoading ? "Validating..." : "Validate column"}
              </button>
            </div>

            {result && (
              <div className="schema-validation-results">
                <div className="schema-result-stats">
                  <div>
                    <span>Valid values</span>
                    <strong>{result.validCount}</strong>
                  </div>

                  <div>
                    <span>Invalid values</span>
                    <strong>{result.mismatchCount}</strong>
                  </div>

                  <div>
                    <span>Mismatch rate</span>
                    <strong>{result.mismatchPercentage}%</strong>
                  </div>
                </div>

                <div
                  className={`schema-result-status ${
                    result.status === "valid" ? "valid" : "invalid"
                  }`}
                >
                  {result.status === "valid"
                    ? "All non-missing values match the selected type."
                    : result.status === "empty"
                      ? "No non-missing values available to validate."
                      : "Schema mismatch detected. Review the invalid values below."}
                </div>

                {result.mismatches?.length > 0 &&
                  (() => {
                    const page = schemaMismatchPages[column] || 1;
                    const pageSize = 10;
                    const totalPages = Math.max(1, Math.ceil(result.mismatches.length / pageSize));
                    const start = (page - 1) * pageSize;
                    const pageItems = result.mismatches.slice(start, start + pageSize);
                    const rowColumns = selectedDataset.columns || [];
                    return (
                      <div className="schema-mismatch-review">
                        <div className="schema-mismatch-heading">
                          <div>
                            <strong>Rows with schema mismatches</strong>
                            <span>
                              Showing {start + 1}–
                              {Math.min(start + pageSize, result.mismatches.length)} of{" "}
                              {result.mismatches.length}
                            </span>
                          </div>
                          <span className="schema-page-size">10 rows per page</span>
                        </div>
                        <div className="table-wrap schema-full-row-table">
                          <table>
                            <thead>
                              <tr>
                                <th>DATA ROW</th>
                                <th>INVALID VALUE</th>
                                <th>DETECTED TYPE</th>
                                <th>EXPECTED TYPE</th>
                                {rowColumns.map((name) => (
                                  <th key={name}>{name}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {pageItems.map((item, index) => {
                                const fullRecord = getRecordForRow(item.row);
                                return (
                                  <tr key={`${item.row}-${index}`}>
                                    <td>
                                      <strong>{item.row}</strong>
                                    </td>
                                    <td className="schema-invalid-value">
                                      {String(item.value ?? "")}
                                    </td>
                                    <td>{item.detectedType || "Unknown"}</td>
                                    <td>{item.expectedType || currentType}</td>
                                    {rowColumns.map((name) => (
                                      <td key={name}>{String(fullRecord?.[name] ?? "—")}</td>
                                    ))}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                        {totalPages > 1 && (
                          <div className="schema-mismatch-pagination">
                            <span>
                              Page {page} of {totalPages}
                            </span>
                            <div>
                              <button
                                type="button"
                                className="secondary-button"
                                disabled={page <= 1}
                                onClick={() =>
                                  setSchemaMismatchPages((p) => ({
                                    ...p,
                                    [column]: Math.max(1, page - 1),
                                  }))
                                }
                              >
                                Previous
                              </button>
                              <button
                                type="button"
                                className="secondary-button"
                                disabled={page >= totalPages}
                                onClick={() =>
                                  setSchemaMismatchPages((p) => ({
                                    ...p,
                                    [column]: Math.min(totalPages, page + 1),
                                  }))
                                }
                              >
                                Next
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
