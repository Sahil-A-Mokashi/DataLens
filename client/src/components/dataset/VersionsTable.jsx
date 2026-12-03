export default function VersionsTable({ selectedVersion, setSelectedVersion, versions }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>VERSION</th>
            <th>ROWS</th>
            <th>QUALITY SCORE</th>
            <th>MISSING VALUES FILLED</th>
            <th>DUPLICATES REMOVED</th>
          </tr>
        </thead>

        <tbody>
          {[...versions]
            .sort((a, b) => b.versionNumber - a.versionNumber)
            .map((version) => (
              <tr
                key={version.versionNumber}
                onClick={() => setSelectedVersion(version)}
                className={`version-clickable-row ${
                  selectedVersion?.versionNumber === version.versionNumber
                    ? "selected-version-row"
                    : ""
                }`}
              >
                <td>
                  <strong>{version.label}</strong>

                  {version.versionNumber === 1 && (
                    <span className="status-pill good">Original</span>
                  )}
                </td>

                <td>{version.rowCount ?? "—"}</td>

                <td>
                  <strong>
                    {version.qualityScore == null
                      ? "Not assessed"
                      : `${Number(version.qualityScore).toFixed(2)}%`}
                  </strong>
                </td>

                <td>{version.changeSummary?.missingValuesFilled || 0}</td>

                <td>{version.changeSummary?.duplicateRowsRemoved || 0}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
