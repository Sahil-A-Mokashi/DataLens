const EXTRA_COLUMNS = {
  invalid: [
    { label: "Detected type", get: (row) => row.detectedType || "—" },
    { label: "Expected type", get: (row, fallback) => row.expectedType || fallback || "—" },
  ],
  outlier: [{ label: "Direction", get: (row) => row.direction || "—" }],
};

export default function IssueRowsTable({
  variant,
  columns,
  rows,
  issueColumn,
  excluded,
  getRecord,
  onToggle,
  expectedFallback,
}) {
  const extras = EXTRA_COLUMNS[variant];
  const emptyText = variant === "invalid" ? "No invalid values detected." : "No outliers detected.";

  return (
    <div className="table-wrap issue-rows-table">
      <table>
        <thead>
          <tr>
            <th className="sticky-col sticky-col-1">Exclude</th>
            <th className="sticky-col sticky-col-2">Row</th>
            {columns.map((column) => (
              <th key={column} className={column === issueColumn ? "focus-col" : ""}>
                {column}
              </th>
            ))}
            {extras.map((extra) => (
              <th key={extra.label}>{extra.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const record = getRecord(row.row) || {};
            const flagged = Boolean(row[variant]);
            return (
              <tr key={`${row.row}-${index}`} className={flagged ? "issue-highlight-row" : ""}>
                <td className="sticky-col sticky-col-1">
                  {flagged ? (
                    <input
                      type="checkbox"
                      checked={excluded.includes(row.row)}
                      onChange={(event) => onToggle(row.row, event.target.checked)}
                    />
                  ) : (
                    "—"
                  )}
                </td>
                <td className="sticky-col sticky-col-2">{row.row}</td>
                {columns.map((column) => (
                  <td
                    key={column}
                    title={String(record[column] ?? "")}
                    className={flagged && column === issueColumn ? "problem-cell" : ""}
                  >
                    {String(record[column] ?? "")}
                  </td>
                ))}
                {extras.map((extra) => (
                  <td key={extra.label}>{extra.get(row, expectedFallback)}</td>
                ))}
              </tr>
            );
          })}
          {!rows.length && (
            <tr>
              <td className="empty-cell" colSpan={columns.length + extras.length + 2}>
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
