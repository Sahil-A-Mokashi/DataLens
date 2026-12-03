import React, { useEffect, useMemo, useRef, useState } from "react";

import "./styles/base.css";
import "./styles/auth.css";
import "./styles/workspace.css";
import "./styles/brand.css";
import "./styles/cleaning.css";
import "./styles/schema.css";
import "./styles/health.css";
import "./styles/assessment-layout.css";
import "./styles/polish.css";
import "./styles/layout-fixes.css";
import "./styles/issue-tables.css";
import "./styles/dark-theme.css";
import DashboardPage from "./components/pages/DashboardPage";
import ActivityTray from "./components/layout/ActivityTray";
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

        <DashboardPage
          addSchemaColumn={addSchemaColumn}
          applyCleaning={applyCleaning}
          averageScore={averageScore}
          cleaning={cleaning}
          cleaningPanelRef={cleaningPanelRef}
          cleaningPreview={cleaningPreview}
          columnManagerOpen={columnManagerOpen}
          columnStrategies={columnStrategies}
          consistentDatasetScore={consistentDatasetScore}
          currentPage={currentPage}
          datasetColumns={datasetColumns}
          datasetMetrics={datasetMetrics}
          datasetPage={datasetPage}
          datasetSortOrder={datasetSortOrder}
          datasetTotal={datasetTotal}
          datasetTotalPages={datasetTotalPages}
          datasets={datasets}
          dateFilterField={dateFilterField}
          dateFrom={dateFrom}
          dateTo={dateTo}
          deleteSelectedDataset={deleteSelectedDataset}
          deletingDataset={deletingDataset}
          error={error}
          exportDataset={exportDataset}
          filteredDatasets={filteredDatasets}
          getPaginatedRows={getPaginatedRows}
          getRecordForRow={getRecordForRow}
          getStatus={getStatus}
          goToDatasetPage={goToDatasetPage}
          handleFileUpload={handleFileUpload}
          highQualityCount={highQualityCount}
          invalidExcludedRows={invalidExcludedRows}
          invalidSectionOpen={invalidSectionOpen}
          invalidStrategies={invalidStrategies}
          issueViewAllRows={issueViewAllRows}
          loadDatasets={loadDatasets}
          loading={loading}
          message={message}
          missingCells={missingCells}
          missingCellsEnd={missingCellsEnd}
          missingCellsPage={missingCellsPage}
          missingCellsStart={missingCellsStart}
          missingCellsTotalPages={missingCellsTotalPages}
          missingSectionOpen={missingSectionOpen}
          navigateToSection={navigateToSection}
          newColumn={newColumn}
          openCleaningPreview={openCleaningPreview}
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
          searchTerm={searchTerm}
          selectedDataset={selectedDataset}
          selectedIssueColumn={selectedIssueColumn}
          selectedVersion={selectedVersion}
          setCleaningPreview={setCleaningPreview}
          setColumnManagerOpen={setColumnManagerOpen}
          setColumnStrategies={setColumnStrategies}
          setDatasetSortOrder={setDatasetSortOrder}
          setDateFilterField={setDateFilterField}
          setDateFrom={setDateFrom}
          setDateTo={setDateTo}
          setInvalidExcludedRows={setInvalidExcludedRows}
          setInvalidSectionOpen={setInvalidSectionOpen}
          setInvalidStrategies={setInvalidStrategies}
          setIssueColumn={setIssueColumn}
          setIssueViewAllRows={setIssueViewAllRows}
          setMessage={setMessage}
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
          setSearchTerm={setSearchTerm}
          setSelectedDataset={setSelectedDataset}
          setSelectedVersion={setSelectedVersion}
          totalIssues={totalIssues}
          totalRows={totalRows}
          uploading={uploading}
          user={user}
          validateSchema={validateSchema}
          versions={versions}
        />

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
        <ActivityTray activityTasks={activityTasks} />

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
