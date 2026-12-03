import { ChevronDown } from "lucide-react";
import { EXPECTED_TYPES } from "../../constants";
import SchemaColumnManager from "./SchemaColumnManager";
import SchemaTypeValidation from "./SchemaTypeValidation";

export default function SchemaValidation({
  addSchemaColumn,
  columnManagerOpen,
  getRecordForRow,
  newColumn,
  removeSchemaColumn,
  renameDrafts,
  renameSchemaColumn,
  restoreSchemaColumn,
  schemaLoading,
  schemaMismatchPages,
  schemaResults,
  schemaSectionOpen,
  schemaSelections,
  selectedDataset,
  setColumnManagerOpen,
  setNewColumn,
  setRenameDrafts,
  setSchemaMismatchPages,
  setSchemaResults,
  setSchemaSectionOpen,
  setSchemaSelections,
  validateSchema,
}) {
  return (
    <div className="schema-validation-section">
      <button
        className="section-toggle"
        type="button"
        onClick={() => setSchemaSectionOpen((value) => !value)}
        aria-expanded={schemaSectionOpen}
      >
        <span>
          <h3>Schema Validation</h3>
          <small>{(selectedDataset.profile || []).length} columns in dataset</small>
        </span>

        <ChevronDown
          className={schemaSectionOpen ? "section-chevron open" : "section-chevron"}
          size={18}
        />
      </button>

      {schemaSectionOpen && (
        <>
          <p>
            Review automatically inferred data types or select an expected type manually to identify
            inconsistent values.
          </p>

          {/* COLUMN MANAGEMENT */}

          <SchemaColumnManager
            addSchemaColumn={addSchemaColumn}
            columnManagerOpen={columnManagerOpen}
            newColumn={newColumn}
            removeSchemaColumn={removeSchemaColumn}
            renameDrafts={renameDrafts}
            renameSchemaColumn={renameSchemaColumn}
            restoreSchemaColumn={restoreSchemaColumn}
            selectedDataset={selectedDataset}
            setColumnManagerOpen={setColumnManagerOpen}
            setNewColumn={setNewColumn}
            setRenameDrafts={setRenameDrafts}
          />

          {/* COLUMN TYPE VALIDATION */}

          <SchemaTypeValidation
            getRecordForRow={getRecordForRow}
            schemaLoading={schemaLoading}
            schemaMismatchPages={schemaMismatchPages}
            schemaResults={schemaResults}
            schemaSelections={schemaSelections}
            selectedDataset={selectedDataset}
            setSchemaMismatchPages={setSchemaMismatchPages}
            setSchemaResults={setSchemaResults}
            setSchemaSelections={setSchemaSelections}
            validateSchema={validateSchema}
          />
        </>
      )}
    </div>
  );
}
