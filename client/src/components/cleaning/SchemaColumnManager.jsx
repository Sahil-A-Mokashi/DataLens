import SchemaAddForm from "./SchemaAddForm";
import SchemaColumnList from "./SchemaColumnList";

export default function SchemaColumnManager({
  addSchemaColumn,
  columnManagerOpen,
  newColumn,
  removeSchemaColumn,
  renameDrafts,
  renameSchemaColumn,
  restoreSchemaColumn,
  selectedDataset,
  setColumnManagerOpen,
  setNewColumn,
  setRenameDrafts,
}) {
  return (
    <div className="schema-manager">
      <div className="schema-manager-heading">
        <div>
          <h3>Column management</h3>
          <p>Add, rename, remove or restore columns. Every change creates a new dataset version.</p>
        </div>

        <button
          className="secondary-button"
          type="button"
          onClick={() => setColumnManagerOpen((value) => !value)}
        >
          {columnManagerOpen ? "Hide tools" : "Manage columns"}
        </button>
      </div>

      {columnManagerOpen && (
        <>
          <SchemaAddForm
            addSchemaColumn={addSchemaColumn}
            newColumn={newColumn}
            setNewColumn={setNewColumn}
          />

          <SchemaColumnList
            removeSchemaColumn={removeSchemaColumn}
            renameDrafts={renameDrafts}
            renameSchemaColumn={renameSchemaColumn}
            restoreSchemaColumn={restoreSchemaColumn}
            selectedDataset={selectedDataset}
            setRenameDrafts={setRenameDrafts}
          />
        </>
      )}
    </div>
  );
}
