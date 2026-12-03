export default function SchemaColumnList({
  removeSchemaColumn,
  renameDrafts,
  renameSchemaColumn,
  restoreSchemaColumn,
  selectedDataset,
  setRenameDrafts,
}) {
  return (
    <div className="schema-column-management-list">
      {(selectedDataset.columns || []).map((column) => (
        <div className="schema-column-management-row" key={column}>
          <strong>{column}</strong>

          <input
            aria-label={`Rename ${column}`}
            value={renameDrafts[column] ?? column}
            onChange={(event) =>
              setRenameDrafts((previous) => ({
                ...previous,
                [column]: event.target.value,
              }))
            }
          />

          <button
            className="secondary-button"
            type="button"
            onClick={() => renameSchemaColumn(column)}
          >
            Rename
          </button>

          <button
            className="text-button danger-text"
            type="button"
            onClick={() => removeSchemaColumn(column)}
          >
            Remove
          </button>
        </div>
      ))}

      {(selectedDataset.archivedColumns || []).length > 0 && (
        <div className="archived-columns">
          <strong>Archived columns</strong>

          {(selectedDataset.archivedColumns || []).map((item) => (
            <div className="schema-column-management-row" key={item.name}>
              <span>{item.name}</span>
              <span className="muted-copy">Archived</span>

              <button
                className="secondary-button"
                type="button"
                onClick={() => restoreSchemaColumn(item.name)}
              >
                Restore
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
