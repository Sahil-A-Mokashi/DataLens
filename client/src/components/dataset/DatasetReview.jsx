import { X } from "lucide-react";
import ExportActions from "../dataset/ExportActions";
import DatasetHealth from "../dataset/DatasetHealth";
import VersionHistory from "../dataset/VersionHistory";
import SchemaValidation from "../cleaning/SchemaValidation";
import MissingCellsOverview from "../cleaning/MissingCellsOverview";
import MissingTreatment from "../cleaning/MissingTreatment";
import InvalidExplorer from "../cleaning/InvalidExplorer";
import OutlierExplorer from "../cleaning/OutlierExplorer";
import ApplyCleaning from "../cleaning/ApplyCleaning";
import CleaningSections from "../cleaning/CleaningSections";

export default function DatasetReview({
  addSchemaColumn,
  applyCleaning,
  cleaning,
  cleaningPanelRef,
  cleaningPreview,
  columnManagerOpen,
  columnStrategies,
  consistentDatasetScore,
  datasetColumns,
  datasetMetrics,
  exportDataset,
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
  selectedVersion,
  setCleaningPreview,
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
  setSelectedDataset,
  setSelectedVersion,
  validateSchema,
  versions,
}) {
  return (
    <>
      {selectedDataset && (
        <section ref={cleaningPanelRef} className="panel cleaning-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">DATASET REVIEW</p>
              <h2>{selectedDataset.name}</h2>
              <p>Review quality indicators, inspect detected issues and apply cleaning.</p>
            </div>

            <button
              className="icon-button"
              onClick={() => {
                setSelectedDataset(null);
                setCleaningPreview(null);
                setSelectedVersion(null);
              }}
              aria-label="Close dataset review"
            >
              <X size={18} />
            </button>
          </div>

          {/* EXPORT ACTIONS */}

          <ExportActions exportDataset={exportDataset} selectedDataset={selectedDataset} versions={versions} />

          {/* CURRENT DATASET HEALTH */}

          <DatasetHealth consistentDatasetScore={consistentDatasetScore} datasetMetrics={datasetMetrics} selectedDataset={selectedDataset} />

          {/* VERSION HISTORY */}

          <VersionHistory selectedVersion={selectedVersion} setSelectedVersion={setSelectedVersion} versions={versions} />

          {/* CLEANING PREVIEW */}

          <CleaningSections
            addSchemaColumn={addSchemaColumn}
            applyCleaning={applyCleaning}
            cleaning={cleaning}
            cleaningPreview={cleaningPreview}
            columnManagerOpen={columnManagerOpen}
            columnStrategies={columnStrategies}
            datasetColumns={datasetColumns}
            getPaginatedRows={getPaginatedRows}
            getRecordForRow={getRecordForRow}
            invalidExcludedRows={invalidExcludedRows}
            invalidSectionOpen={invalidSectionOpen}
            invalidStrategies={invalidStrategies}
            issueViewAllRows={issueViewAllRows}
            missingCells={missingCells}
            missingCellsEnd={missingCellsEnd}
            missingCellsPage={missingCellsPage}
            missingCellsStart={missingCellsStart}
            missingCellsTotalPages={missingCellsTotalPages}
            missingSectionOpen={missingSectionOpen}
            newColumn={newColumn}
            outlierExcludedRows={outlierExcludedRows}
            outlierSectionOpen={outlierSectionOpen}
            outlierStrategies={outlierStrategies}
            paginatedMissingCells={paginatedMissingCells}
            removeSchemaColumn={removeSchemaColumn}
            renameDrafts={renameDrafts}
            renameSchemaColumn={renameSchemaColumn}
            renderPagination={renderPagination}
            restoreSchemaColumn={restoreSchemaColumn}
            schemaLoading={schemaLoading}
            schemaMismatchPages={schemaMismatchPages}
            schemaResults={schemaResults}
            schemaSectionOpen={schemaSectionOpen}
            schemaSelections={schemaSelections}
            selectedDataset={selectedDataset}
            selectedIssueColumn={selectedIssueColumn}
            setColumnManagerOpen={setColumnManagerOpen}
            setColumnStrategies={setColumnStrategies}
            setInvalidExcludedRows={setInvalidExcludedRows}
            setInvalidSectionOpen={setInvalidSectionOpen}
            setInvalidStrategies={setInvalidStrategies}
            setIssueColumn={setIssueColumn}
            setIssueViewAllRows={setIssueViewAllRows}
            setMissingCellsPage={setMissingCellsPage}
            setMissingSectionOpen={setMissingSectionOpen}
            setNewColumn={setNewColumn}
            setOutlierExcludedRows={setOutlierExcludedRows}
            setOutlierSectionOpen={setOutlierSectionOpen}
            setOutlierStrategies={setOutlierStrategies}
            setRenameDrafts={setRenameDrafts}
            setSchemaMismatchPages={setSchemaMismatchPages}
            setSchemaResults={setSchemaResults}
            setSchemaSectionOpen={setSchemaSectionOpen}
            setSchemaSelections={setSchemaSelections}
            validateSchema={validateSchema}
          />
        </section>
      )}
    </>
  );
}
