import React, { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import "./App.css";
import AuthPage from "./components/pages/AuthPage";
import DashboardGrid from "./components/dashboard/DashboardGrid";
import DatasetReview from "./components/dataset/DatasetReview";
import useAuthState from "./hooks/useAuthState";
import useDatasetState from "./hooks/useDatasetState";
import useCleaningState from "./hooks/useCleaningState";
import useUiState from "./hooks/useUiState";
import useOpenDataState from "./hooks/useOpenDataState";
import useActivityTasks from "./hooks/useActivityTasks";
import useApi from "./hooks/useApi";
import useDatasetList from "./hooks/useDatasetList";
import useDatasetActions from "./hooks/useDatasetActions";
import useAuth from "./hooks/useAuth";
import useCleaningPreview from "./hooks/useCleaningPreview";
import useMissingCells from "./hooks/useMissingCells";
import useSchemaValidation from "./hooks/useSchemaValidation";
import useIssuePaging from "./hooks/useIssuePaging";
import useCleaningActions from "./hooks/useCleaningActions";
import useSchemaColumns from "./hooks/useSchemaColumns";
import useOpenData from "./hooks/useOpenData";
import useDashboardMetrics from "./hooks/useDashboardMetrics";
import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import PageHeading from "./components/dashboard/PageHeading";
import MetricsGrid from "./components/dashboard/MetricsGrid";
import DatasetFilters from "./components/dashboard/DatasetFilters";
import DatasetTable from "./components/dashboard/DatasetTable";
import DatasetPagination from "./components/dashboard/DatasetPagination";
import QualityOverview from "./components/dashboard/QualityOverview";
import DashboardInsights from "./components/dashboard/DashboardInsights";
import ExportActions from "./components/dataset/ExportActions";
import DatasetHealth from "./components/dataset/DatasetHealth";
import VersionHistory from "./components/dataset/VersionHistory";
import SchemaValidation from "./components/cleaning/SchemaValidation";
import MissingCellsOverview from "./components/cleaning/MissingCellsOverview";
import MissingTreatment from "./components/cleaning/MissingTreatment";
import InvalidExplorer from "./components/cleaning/InvalidExplorer";
import OutlierExplorer from "./components/cleaning/OutlierExplorer";
import ApplyCleaning from "./components/cleaning/ApplyCleaning";
import OpenDataPage from "./components/pages/OpenDataPage";
import ReportsPage from "./components/pages/ReportsPage";
import SettingsPage from "./components/pages/SettingsPage";
import HelpPage from "./components/pages/HelpPage";
import Footer from "./components/layout/Footer";

import MetricCard from "./components/common/MetricCard";
import "./styles/issue-tables.css";
import IssueRowsTable from "./components/issues/IssueRowsTable";

function App() {
  const { authForm, authLoading, authMode, setAuthForm, setAuthLoading, setAuthMode, setToken, setUser, token, user } = useAuthState();
  const {
    cleaningPreview,
    datasetPage,
    datasetSortOrder,
    datasetTotal,
    datasetTotalPages,
    datasets,
    dateFilterField,
    dateFrom,
    dateTo,
    deletingDataset,
    loading,
    searchTerm,
    selectedDataset,
    selectedVersion,
    setCleaningPreview,
    setDatasetPage,
    setDatasetSortOrder,
    setDatasetTotal,
    setDatasetTotalPages,
    setDatasets,
    setDateFilterField,
    setDateFrom,
    setDateTo,
    setDeletingDataset,
    setLoading,
    setSearchTerm,
    setSelectedDataset,
    setSelectedVersion,
    setUploading,
    setVersions,
    uploading,
    versions,
  } = useDatasetState();
  const {
    MISSING_CELLS_PER_PAGE,
    cleaning,
    columnManagerOpen,
    columnStrategies,
    invalidExcludedRows,
    invalidSectionOpen,
    invalidStrategies,
    issuePageInputs,
    issuePages,
    issueViewAllRows,
    missingCellsPage,
    missingSectionOpen,
    newColumn,
    outlierExcludedRows,
    outlierSectionOpen,
    outlierStrategies,
    renameDrafts,
    schemaLoading,
    schemaResults,
    schemaSectionOpen,
    schemaSelections,
    selectedIssueColumn,
    setCleaning,
    setColumnManagerOpen,
    setColumnStrategies,
    setInvalidExcludedRows,
    setInvalidSectionOpen,
    setInvalidStrategies,
    setIssuePageInputs,
    setIssuePages,
    setIssueViewAllRows,
    setMissingCellsPage,
    setMissingSectionOpen,
    setNewColumn,
    setOutlierExcludedRows,
    setOutlierSectionOpen,
    setOutlierStrategies,
    setRenameDrafts,
    setSchemaLoading,
    setSchemaResults,
    setSchemaSectionOpen,
    setSchemaSelections,
    setSelectedIssueColumn,
  } = useCleaningState();
  const {
    activityTasks,
    cleaningPanelRef,
    currentPage,
    darkMode,
    error,
    message,
    navigateToSection,
    schemaMismatchPages,
    setActivityTasks,
    setCurrentPage,
    setDarkMode,
    setError,
    setMessage,
    setSchemaMismatchPages,
  } = useUiState();
  const {
    openDataError,
    openDataLoading,
    openDataQuery,
    openDataResults,
    openDataTotal,
    setOpenDataError,
    setOpenDataLoading,
    setOpenDataQuery,
    setOpenDataResults,
    setOpenDataTotal,
  } = useOpenDataState();
  const { finishActivityTask, startActivityTask, updateActivityTask } = useActivityTasks({
    setActivityTasks,
  });
  const { apiRequest } = useApi({ token });
  const { filteredDatasets, goToDatasetPage, loadDatasets } = useDatasetList({
    apiRequest,
    cleaningPanelRef,
    datasetPage,
    datasetSortOrder,
    datasetTotalPages,
    datasets,
    dateFilterField,
    dateFrom,
    dateTo,
    searchTerm,
    selectedDataset,
    setDatasetPage,
    setDatasetTotal,
    setDatasetTotalPages,
    setDatasets,
    setError,
    setLoading,
    token,
  });
  const { missingCells, missingCellsEnd, missingCellsStart, missingCellsTotalPages, paginatedMissingCells } = useMissingCells({
    MISSING_CELLS_PER_PAGE,
    cleaningPreview,
    missingCellsPage,
  });
  const { handleAuth, logout } = useAuth({
    authForm,
    authMode,
    setAuthForm,
    setAuthLoading,
    setCleaningPreview,
    setCurrentPage,
    setDatasets,
    setError,
    setMessage,
    setMissingCellsPage,
    setSelectedDataset,
    setSelectedVersion,
    setToken,
    setUser,
    setVersions,
  });
  const { deleteSelectedDataset, exportDataset, handleFileUpload, refreshSelectedDataset } = useDatasetActions({
    apiRequest,
    datasetPage,
    finishActivityTask,
    loadDatasets,
    selectedDataset,
    setCleaningPreview,
    setDateFilterField,
    setDateFrom,
    setDateTo,
    setDeletingDataset,
    setError,
    setMessage,
    setMissingCellsPage,
    setSchemaResults,
    setSchemaSelections,
    setSearchTerm,
    setSelectedDataset,
    setSelectedVersion,
    setUploading,
    setVersions,
    startActivityTask,
    updateActivityTask,
  });
  const { openCleaningPreview } = useCleaningPreview({
    apiRequest,
    setCleaningPreview,
    setColumnStrategies,
    setError,
    setInvalidExcludedRows,
    setInvalidSectionOpen,
    setInvalidStrategies,
    setIssuePages,
    setIssueViewAllRows,
    setMessage,
    setMissingSectionOpen,
    setOutlierExcludedRows,
    setOutlierSectionOpen,
    setOutlierStrategies,
    setSchemaLoading,
    setSchemaResults,
    setSchemaSelections,
    setSelectedDataset,
    setSelectedIssueColumn,
    setSelectedVersion,
    setVersions,
  });
  const { datasetColumns, getRecordForRow, validateSchema } = useSchemaValidation({
    apiRequest,
    schemaSelections,
    selectedDataset,
    setError,
    setSchemaLoading,
    setSchemaResults,
    setSchemaSelections,
  });
  const { getPaginatedRows, renderPagination, setIssueColumn } = useIssuePaging({
    issuePageInputs,
    issuePages,
    setIssuePageInputs,
    setIssuePages,
    setIssueViewAllRows,
    setSelectedIssueColumn,
  });
  const { applyCleaning, runColumnOperation } = useCleaningActions({
    apiRequest,
    columnStrategies,
    finishActivityTask,
    invalidExcludedRows,
    invalidStrategies,
    outlierExcludedRows,
    outlierStrategies,
    refreshSelectedDataset,
    selectedDataset,
    setCleaning,
    setError,
    setMessage,
    startActivityTask,
    updateActivityTask,
  });
  const { addSchemaColumn, removeSchemaColumn, renameSchemaColumn, restoreSchemaColumn } = useSchemaColumns({ newColumn, renameDrafts, runColumnOperation, setNewColumn });
  const { searchOpenData } = useOpenData({
    apiRequest,
    openDataQuery,
    setOpenDataError,
    setOpenDataLoading,
    setOpenDataResults,
    setOpenDataTotal,
  });
  const { averageScore, consistentDatasetScore, datasetMetrics, getStatus, highQualityCount, totalIssues, totalRows } = useDashboardMetrics({ datasets, selectedDataset });

  if (!token) {
    return (
      <AuthPage
        authForm={authForm}
        authLoading={authLoading}
        authMode={authMode}
        error={error}
        handleAuth={handleAuth}
        setAuthForm={setAuthForm}
        setAuthMode={setAuthMode}
        setError={setError}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar currentPage={currentPage} logout={logout} navigateToSection={navigateToSection} setCurrentPage={setCurrentPage} user={user} />

      <main className="main-content" id="dashboard">
        <Topbar darkMode={darkMode} setDarkMode={setDarkMode} user={user} />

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

        {/* OPEN DATA EXPLORER */}

        <OpenDataPage
          currentPage={currentPage}
          openDataError={openDataError}
          openDataLoading={openDataLoading}
          openDataQuery={openDataQuery}
          openDataResults={openDataResults}
          openDataTotal={openDataTotal}
          searchOpenData={searchOpenData}
          setOpenDataQuery={setOpenDataQuery}
        />

        <ReportsPage
          averageScore={averageScore}
          currentPage={currentPage}
          datasetPage={datasetPage}
          datasetTotal={datasetTotal}
          datasets={datasets}
          loadDatasets={loadDatasets}
          totalIssues={totalIssues}
          totalRows={totalRows}
        />

        <SettingsPage currentPage={currentPage} darkMode={darkMode} setDarkMode={setDarkMode} user={user} />

        <HelpPage currentPage={currentPage} user={user} />

        {/* NON-BLOCKING RECENT TASKS */}
        {activityTasks.length > 0 && (
          <aside className="activity-tray" aria-live="polite" aria-label="Recent task activity">
            <div className="activity-tray-heading">
              <strong>Recent activity</strong>
              <span>Last {activityTasks.length} tasks</span>
            </div>
            <div className="activity-task-list">
              {activityTasks.map((task) => (
                <div className="activity-task" key={task.id}>
                  <div className="activity-task-top">
                    <span className="activity-task-label" title={task.label}>
                      {task.label}
                    </span>
                    {task.status === "complete" ? (
                      <span className="activity-task-done">
                        <CheckCircle2 size={15} /> Done
                      </span>
                    ) : task.status === "error" ? (
                      <span className="activity-task-error">
                        <AlertCircle size={15} /> Failed
                      </span>
                    ) : (
                      <span className="activity-task-percent">{task.progress}%</span>
                    )}
                  </div>
                  {task.status === "running" && (
                    <div className="activity-progress-track">
                      <div style={{ width: `${task.progress}%` }} />
                    </div>
                  )}
                  {task.status === "error" && task.errorLabel && <small className="activity-error-detail">{task.errorLabel}</small>}
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* FOOTER */}

        <Footer />
      </main>
    </div>
  );
}

// --------------------------------------------------
// METRIC CARD
// --------------------------------------------------

export default App;
