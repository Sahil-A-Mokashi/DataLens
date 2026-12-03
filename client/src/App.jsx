import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Database,
  FileCheck2,
  FileSpreadsheet,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  ShieldCheck,
  Upload,
  Users,
  X,
  RefreshCw,
  Download,
  Sparkles,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  BarChart3,
  Sun,
  Moon,
  FileBarChart,
  Mail,
  BookOpen,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import "./App.css";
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
import { API_URL, PAGE_SIZE, DATASET_PAGE_SIZE, EXPECTED_TYPES } from "./constants";
import MetricCard from "./components/common/MetricCard";
import "./styles/issue-tables.css";
import IssueRowsTable from "./components/issues/IssueRowsTable";

function App() {
  const {
    authForm,
    authLoading,
    authMode,
    setAuthForm,
    setAuthLoading,
    setAuthMode,
    setToken,
    setUser,
    token,
    user,
  } = useAuthState();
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
  const {
    missingCells,
    missingCellsEnd,
    missingCellsStart,
    missingCellsTotalPages,
    paginatedMissingCells,
  } = useMissingCells({ MISSING_CELLS_PER_PAGE, cleaningPreview, missingCellsPage });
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
  const { deleteSelectedDataset, exportDataset, handleFileUpload, refreshSelectedDataset } =
    useDatasetActions({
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
  const { addSchemaColumn, removeSchemaColumn, renameSchemaColumn, restoreSchemaColumn } =
    useSchemaColumns({ newColumn, renameDrafts, runColumnOperation, setNewColumn });
  const { searchOpenData } = useOpenData({
    apiRequest,
    openDataQuery,
    setOpenDataError,
    setOpenDataLoading,
    setOpenDataResults,
    setOpenDataTotal,
  });
  const {
    averageScore,
    consistentDatasetScore,
    datasetMetrics,
    getStatus,
    highQualityCount,
    totalIssues,
    totalRows,
  } = useDashboardMetrics({ datasets, selectedDataset });

  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="brand auth-brand">
            <div className="brand-icon datalens-brand-icon">
              <Database size={26} className="brand-database-mark" />
              <Search size={14} className="brand-lens-mark" />
            </div>
            <span>
              Data<span className="brand-light">Lens</span>
            </span>
          </div>

          <p className="eyebrow">DATA QUALITY PLATFORM</p>

          <h1>{authMode === "login" ? "Welcome back" : "Create your account"}</h1>

          <p className="subtitle">
            {authMode === "login"
              ? "Sign in to profile, analyse and improve your data quality."
              : "Create your workspace and start building better-quality datasets."}
          </p>

          {error && (
            <div className="error-message">
              <AlertCircle size={17} />
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="auth-form">
            {authMode === "register" && (
              <label>
                Full name
                <input
                  required
                  minLength={2}
                  value={authForm.name}
                  onChange={(event) =>
                    setAuthForm({
                      ...authForm,
                      name: event.target.value,
                    })
                  }
                  placeholder="Your name"
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                required
                value={authForm.email}
                onChange={(event) =>
                  setAuthForm({
                    ...authForm,
                    email: event.target.value,
                  })
                }
                placeholder="you@example.com"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                required
                minLength={8}
                value={authForm.password}
                onChange={(event) =>
                  setAuthForm({
                    ...authForm,
                    password: event.target.value,
                  })
                }
                placeholder="At least 8 characters"
              />
            </label>

            <button className="primary-button auth-submit" disabled={authLoading}>
              {authLoading ? "Please wait..." : authMode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>

          <p className="auth-switch">
            {authMode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              className="text-button"
              onClick={() => {
                setAuthMode(authMode === "login" ? "register" : "login");
                setError("");
              }}
            >
              {authMode === "login" ? "Register" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        currentPage={currentPage}
        logout={logout}
        navigateToSection={navigateToSection}
        setCurrentPage={setCurrentPage}
        user={user}
      />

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

            <MetricsGrid
              averageScore={averageScore}
              datasetTotal={datasetTotal}
              totalIssues={totalIssues}
              totalRows={totalRows}
            />

            {/* MAIN DASHBOARD GRID */}

            <section className="content-grid">
              <div className="panel datasets-panel" id="datasets">
                <div className="panel-heading">
                  <div>
                    <h2>Recent datasets</h2>
                    <p>Review the quality of your uploaded data.</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => loadDatasets(datasetPage)}
                    disabled={loading}
                  >
                    Refresh <RefreshCw size={15} />
                  </button>
                </div>

                {/* DATASET SEARCH */}

                <div className="search-box">
                  <Search size={17} />

                  <input
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search datasets..."
                  />
                </div>

                {/* DATE FILTERS */}

                <DatasetFilters
                  datasetSortOrder={datasetSortOrder}
                  dateFilterField={dateFilterField}
                  dateFrom={dateFrom}
                  dateTo={dateTo}
                  setDatasetSortOrder={setDatasetSortOrder}
                  setDateFilterField={setDateFilterField}
                  setDateFrom={setDateFrom}
                  setDateTo={setDateTo}
                />

                {/* DATASET TABLE */}

                <DatasetTable
                  deleteSelectedDataset={deleteSelectedDataset}
                  deletingDataset={deletingDataset}
                  filteredDatasets={filteredDatasets}
                  getStatus={getStatus}
                  loading={loading}
                  openCleaningPreview={openCleaningPreview}
                />

                {/* DATASET PAGINATION */}

                <DatasetPagination
                  datasetPage={datasetPage}
                  datasetTotal={datasetTotal}
                  datasetTotalPages={datasetTotalPages}
                  goToDatasetPage={goToDatasetPage}
                  loading={loading}
                />
              </div>

              {/* RIGHT-SIDE QUALITY OVERVIEW */}

              <QualityOverview
                averageScore={averageScore}
                datasetTotal={datasetTotal}
                highQualityCount={highQualityCount}
                totalIssues={totalIssues}
                user={user}
              />
            </section>

            <DashboardInsights
              datasets={datasets}
              highQualityCount={highQualityCount}
              navigateToSection={navigateToSection}
              totalIssues={totalIssues}
            />

            {/* DATASET REVIEW */}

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

                <ExportActions
                  exportDataset={exportDataset}
                  selectedDataset={selectedDataset}
                  versions={versions}
                />

                {/* CURRENT DATASET HEALTH */}

                <DatasetHealth
                  consistentDatasetScore={consistentDatasetScore}
                  datasetMetrics={datasetMetrics}
                  selectedDataset={selectedDataset}
                />

                {/* VERSION HISTORY */}

                <VersionHistory
                  selectedVersion={selectedVersion}
                  setSelectedVersion={setSelectedVersion}
                  versions={versions}
                />

                {/* CLEANING PREVIEW */}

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
              </section>
            )}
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

        <SettingsPage
          currentPage={currentPage}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          user={user}
        />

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
                  {task.status === "error" && task.errorLabel && (
                    <small className="activity-error-detail">{task.errorLabel}</small>
                  )}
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
