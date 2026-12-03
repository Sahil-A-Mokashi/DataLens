export default function MissingCellsOverview({
  datasetColumns,
  getRecordForRow,
  missingCells,
  missingCellsEnd,
  missingCellsPage,
  missingCellsStart,
  missingCellsTotalPages,
  paginatedMissingCells,
  setMissingCellsPage,
}) {
  return (
    <div className="missing-cells-overview">
      <h3>Detected missing cells</h3>

      {missingCells.length > 0 ? (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ROW</th>
                  <th>MISSING COLUMN</th>
                  {datasetColumns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedMissingCells.map((cell, index) => {
                  const record = getRecordForRow(cell.row);

                  return (
                    <tr key={`${cell.row}-${cell.column}-${index}`}>
                      <td>{cell.row}</td>
                      <td>
                        <strong>{cell.column}</strong>
                      </td>
                      {datasetColumns.map((column) => (
                        <td
                          key={column}
                          className={column === cell.column ? "missing-cell-highlight" : ""}
                        >
                          {column === cell.column ? "Missing" : String(record[column] ?? "")}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="pagination-controls">
            <span>
              Showing {missingCellsStart}–{missingCellsEnd} of {missingCells.length} missing cells
            </span>
            <div className="pagination-buttons">
              <button
                type="button"
                className="secondary-button"
                disabled={missingCellsPage <= 1}
                onClick={() => setMissingCellsPage((page) => Math.max(1, page - 1))}
              >
                Previous
              </button>
              <span>
                Page {missingCellsPage} of {missingCellsTotalPages}
              </span>
              <button
                type="button"
                className="secondary-button"
                disabled={missingCellsPage >= missingCellsTotalPages}
                onClick={() =>
                  setMissingCellsPage((page) => Math.min(missingCellsTotalPages, page + 1))
                }
              >
                Next
              </button>
            </div>
          </div>
        </>
      ) : (
        <p>No missing cells detected.</p>
      )}
    </div>
  );
}
