import { AlertCircle, CheckCircle2, X } from "lucide-react";
import PageHeading from "../dashboard/PageHeading";
import MetricsGrid from "../dashboard/MetricsGrid";
import DashboardGrid from "../dashboard/DashboardGrid";
import DashboardInsights from "../dashboard/DashboardInsights";
import DatasetReview from "../dataset/DatasetReview";

export default function DashboardPage({
  addSchemaColumn,
  applyCleaning,
  averageScore,
  cleaning,
  cleaningPanelRef,
  cleaningPreview,
  columnManagerOpen,
  columnStrategies,
  consistentDatasetScore,
  currentPage,
  datasetColumns,
  datasetMetrics,
  datasetPage,
  datasetSortOrder,
  datasetTotal,
  datasetTotalPages,
  datasets,
  dateFilterField,
  dateFrom,
  dateTo,
  deleteSelectedDataset,
  deletingDataset,
  error,
  exportDataset,
  filteredDatasets,
  getPaginatedRows,
  getRecordForRow,
  getStatus,
  goToDatasetPage,
  handleFileUpload,
  highQualityCount,
  invalidExcludedRows,
  invalidSectionOpen,
  invalidStrategies,
  issueViewAllRows,
  loadDatasets,
  loading,
  message,
  missingCells,
  missingCellsEnd,
  missingCellsPage,
  missingCellsStart,
  missingCellsTotalPages,
  missingSectionOpen,
  navigateToSection,
  newColumn,
  openCleaningPreview,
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
  searchTerm,
  selectedDataset,
  selectedIssueColumn,
  selectedVersion,
  setCleaningPreview,
  setColumnManagerOpen,
  setColumnStrategies,
  setDatasetSortOrder,
  setDateFilterField,
  setDateFrom,
  setDateTo,
  setInvalidExcludedRows,
  setInvalidSectionOpen,
  setInvalidStrategies,
  setIssueColumn,
  setIssueViewAllRows,
  setMessage,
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
  setSearchTerm,
  setSelectedDataset,
  setSelectedVersion,
  totalIssues,
  totalRows,
  uploading,
  user,
  validateSchema,
  versions,
}) {
  return (
    <>
      {currentPage === "dashboard" && (
        <>
          {/* PAGE HEADING */}

          <PageHeading handleFileUpload={handleFileUpload} uploading={uploading} />

          {/* NOTIFICATIONS */}

          {error && (
            <div className="error-message">
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          {message && (
            <div className="success-message">
              <CheckCircle2 size={17} />
              {message}

              <button onClick={() => setMessage("")} aria-label="Dismiss">
                <X size={16} />
              </button>
            </div>
          )}

          {/* DASHBOARD METRICS */}

          <MetricsGrid averageScore={averageScore} datasetTotal={datasetTotal} totalIssues={totalIssues} totalRows={totalRows} />

          {/* MAIN DASHBOARD GRID */}

          <DashboardGrid
            averageScore={averageScore}
            datasetPage={datasetPage}
            datasetSortOrder={datasetSortOrder}
            datasetTotal={datasetTotal}
            datasetTotalPages={datasetTotalPages}
            dateFilterField={dateFilterField}
            dateFrom={dateFrom}
            dateTo={dateTo}
            deleteSelectedDataset={deleteSelectedDataset}
            deletingDataset={deletingDataset}
            filteredDatasets={filteredDatasets}
            getStatus={getStatus}
            goToDatasetPage={goToDatasetPage}
            highQualityCount={highQualityCount}
            loadDatasets={loadDatasets}
            loading={loading}
            openCleaningPreview={openCleaningPreview}
            searchTerm={searchTerm}
            setDatasetSortOrder={setDatasetSortOrder}
            setDateFilterField={setDateFilterField}
            setDateFrom={setDateFrom}
            setDateTo={setDateTo}
            setSearchTerm={setSearchTerm}
            totalIssues={totalIssues}
            user={user}
          />

          <DashboardInsights datasets={datasets} highQualityCount={highQualityCount} navigateToSection={navigateToSection} totalIssues={totalIssues} />

          {/* DATASET REVIEW */}

          <DatasetReview
            addSchemaColumn={addSchemaColumn}
            applyCleaning={applyCleaning}
            cleaning={cleaning}
            cleaningPanelRef={cleaningPanelRef}
            cleaningPreview={cleaningPreview}
            columnManagerOpen={columnManagerOpen}
            columnStrategies={columnStrategies}
            consistentDatasetScore={consistentDatasetScore}
            datasetColumns={datasetColumns}
            datasetMetrics={datasetMetrics}
            exportDataset={exportDataset}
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
            selectedVersion={selectedVersion}
            setCleaningPreview={setCleaningPreview}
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
            setSelectedDataset={setSelectedDataset}
            setSelectedVersion={setSelectedVersion}
            validateSchema={validateSchema}
            versions={versions}
          />
        </>
      )}
    </>
  );
}
