import SchemaValidation from "../cleaning/SchemaValidation";
import MissingCellsOverview from "../cleaning/MissingCellsOverview";
import MissingTreatment from "../cleaning/MissingTreatment";
import InvalidExplorer from "../cleaning/InvalidExplorer";
import OutlierExplorer from "../cleaning/OutlierExplorer";
import ApplyCleaning from "../cleaning/ApplyCleaning";

export default function CleaningSections({
  addSchemaColumn,
  applyCleaning,
  cleaning,
  cleaningPreview,
  columnManagerOpen,
  columnStrategies,
  datasetColumns,
  getPaginatedRows,
  getRecordForRow,
  invalidExcludedRows,
  invalidSectionOpen,
  invalidStrategies,
  issueViewAllRows,
  missingCells,
  missingCellsEnd,
  missingCellsPage,
  missingCellsStart,
  missingCellsTotalPages,
  missingSectionOpen,
  newColumn,
  outlierExcludedRows,
  outlierSectionOpen,
  outlierStrategies,
  paginatedMissingCells,
  removeSchemaColumn,
  renameDrafts,
  renameSchemaColumn,
  renderPagination,
  restoreSchemaColumn,
  schemaLoading,
  schemaMismatchPages,
  schemaResults,
  schemaSectionOpen,
  schemaSelections,
  selectedDataset,
  selectedIssueColumn,
  setColumnManagerOpen,
  setColumnStrategies,
  setInvalidExcludedRows,
  setInvalidSectionOpen,
  setInvalidStrategies,
  setIssueColumn,
  setIssueViewAllRows,
  setMissingCellsPage,
  setMissingSectionOpen,
  setNewColumn,
  setOutlierExcludedRows,
  setOutlierSectionOpen,
  setOutlierStrategies,
  setRenameDrafts,
  setSchemaMismatchPages,
  setSchemaResults,
  setSchemaSectionOpen,
  setSchemaSelections,
  validateSchema,
}) {
  return (
    <>
      {cleaningPreview ? (
        <>
          <div className="preview-stats">
            <div>
              <span>Rows</span>
              <strong>{cleaningPreview.totalRows ?? 0}</strong>
            </div>

            <div>
              <span>Missing values</span>
              <strong>{cleaningPreview.missingValuesFound ?? 0}</strong>
            </div>

            <div>
              <span>Exact duplicate rows</span>
              <strong>{cleaningPreview.duplicateRowsFound ?? 0}</strong>
            </div>
          </div>

          {/* SCHEMA VALIDATION */}

          <SchemaValidation
            addSchemaColumn={addSchemaColumn}
            columnManagerOpen={columnManagerOpen}
            getRecordForRow={getRecordForRow}
            newColumn={newColumn}
            removeSchemaColumn={removeSchemaColumn}
            renameDrafts={renameDrafts}
            renameSchemaColumn={renameSchemaColumn}
            restoreSchemaColumn={restoreSchemaColumn}
            schemaLoading={schemaLoading}
            schemaMismatchPages={schemaMismatchPages}
            schemaResults={schemaResults}
            schemaSectionOpen={schemaSectionOpen}
            schemaSelections={schemaSelections}
            selectedDataset={selectedDataset}
            setColumnManagerOpen={setColumnManagerOpen}
            setNewColumn={setNewColumn}
            setRenameDrafts={setRenameDrafts}
            setSchemaMismatchPages={setSchemaMismatchPages}
            setSchemaResults={setSchemaResults}
            setSchemaSectionOpen={setSchemaSectionOpen}
            setSchemaSelections={setSchemaSelections}
            validateSchema={validateSchema}
          />

          {/* MISSING CELLS OVERVIEW */}

          <MissingCellsOverview
            datasetColumns={datasetColumns}
            getRecordForRow={getRecordForRow}
            missingCells={missingCells}
            missingCellsEnd={missingCellsEnd}
            missingCellsPage={missingCellsPage}
            missingCellsStart={missingCellsStart}
            missingCellsTotalPages={missingCellsTotalPages}
            paginatedMissingCells={paginatedMissingCells}
            setMissingCellsPage={setMissingCellsPage}
          />

          {/* MISSING VALUE TREATMENT */}

          <MissingTreatment
            cleaningPreview={cleaningPreview}
            columnStrategies={columnStrategies}
            missingSectionOpen={missingSectionOpen}
            setColumnStrategies={setColumnStrategies}
            setMissingSectionOpen={setMissingSectionOpen}
          />

          {/* INVALID VALUE EXPLORER */}

          <InvalidExplorer
            cleaningPreview={cleaningPreview}
            datasetColumns={datasetColumns}
            getPaginatedRows={getPaginatedRows}
            getRecordForRow={getRecordForRow}
            invalidExcludedRows={invalidExcludedRows}
            invalidSectionOpen={invalidSectionOpen}
            invalidStrategies={invalidStrategies}
            issueViewAllRows={issueViewAllRows}
            renderPagination={renderPagination}
            selectedDataset={selectedDataset}
            selectedIssueColumn={selectedIssueColumn}
            setInvalidExcludedRows={setInvalidExcludedRows}
            setInvalidSectionOpen={setInvalidSectionOpen}
            setInvalidStrategies={setInvalidStrategies}
            setIssueColumn={setIssueColumn}
            setIssueViewAllRows={setIssueViewAllRows}
          />

          {/* OUTLIER EXPLORER */}

          <OutlierExplorer
            cleaningPreview={cleaningPreview}
            datasetColumns={datasetColumns}
            getPaginatedRows={getPaginatedRows}
            getRecordForRow={getRecordForRow}
            issueViewAllRows={issueViewAllRows}
            outlierExcludedRows={outlierExcludedRows}
            outlierSectionOpen={outlierSectionOpen}
            outlierStrategies={outlierStrategies}
            renderPagination={renderPagination}
            selectedDataset={selectedDataset}
            selectedIssueColumn={selectedIssueColumn}
            setIssueColumn={setIssueColumn}
            setIssueViewAllRows={setIssueViewAllRows}
            setOutlierExcludedRows={setOutlierExcludedRows}
            setOutlierSectionOpen={setOutlierSectionOpen}
            setOutlierStrategies={setOutlierStrategies}
          />

          {/* APPLY CLEANING */}

          <ApplyCleaning
            applyCleaning={applyCleaning}
            cleaning={cleaning}
            columnStrategies={columnStrategies}
            invalidStrategies={invalidStrategies}
            outlierStrategies={outlierStrategies}
          />
        </>
      ) : (
        <p>Loading cleaning preview...</p>
      )}
    </>
  );
}
