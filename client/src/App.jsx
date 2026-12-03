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
  const [token, setToken] = useState(() => sessionStorage.getItem("datalens_token") || "");

  const [user, setUser] = useState(() =>
    JSON.parse(sessionStorage.getItem("datalens_user") || "null"),
  );

  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  // --------------------------------------------------
  // DATASET STATE
  // --------------------------------------------------

  const [datasets, setDatasets] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [cleaningPreview, setCleaningPreview] = useState(null);

  const [datasetPage, setDatasetPage] = useState(1);
  const [datasetTotalPages, setDatasetTotalPages] = useState(1);
  const [datasetTotal, setDatasetTotal] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilterField, setDateFilterField] = useState("uploaded");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [datasetSortOrder, setDatasetSortOrder] = useState("recent");

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingDataset, setDeletingDataset] = useState(false);

  // --------------------------------------------------
  // VERSION HISTORY
  // --------------------------------------------------

  const [versions, setVersions] = useState([]);
  const [selectedVersion, setSelectedVersion] = useState(null);

  // --------------------------------------------------
  // CLEANING STRATEGIES
  // --------------------------------------------------

  const [columnStrategies, setColumnStrategies] = useState({});
  const [invalidStrategies, setInvalidStrategies] = useState({});
  const [outlierStrategies, setOutlierStrategies] = useState({});

  const [cleaning, setCleaning] = useState(false);

  // --------------------------------------------------
  // SECTION VISIBILITY
  // --------------------------------------------------

  const [schemaSectionOpen, setSchemaSectionOpen] = useState(true);
  const [missingSectionOpen, setMissingSectionOpen] = useState(false);
  const [invalidSectionOpen, setInvalidSectionOpen] = useState(false);
  const [outlierSectionOpen, setOutlierSectionOpen] = useState(false);

  // --------------------------------------------------
  // ISSUE EXPLORER
  // --------------------------------------------------

  const [activeIssueType, setActiveIssueType] = useState("invalid");

  const [selectedIssueColumn, setSelectedIssueColumn] = useState({
    missing: "",
    invalid: "",
    outlier: "",
  });

  const [issuePages, setIssuePages] = useState({
    missing: 1,
    invalid: 1,
    outlier: 1,
  });

  const [issuePageInputs, setIssuePageInputs] = useState({
    missing: "",
    invalid: "",
    outlier: "",
  });

  const [issueViewAllRows, setIssueViewAllRows] = useState({
    missing: false,
    invalid: false,
    outlier: false,
  });

  const [invalidExcludedRows, setInvalidExcludedRows] = useState({});
  const [outlierExcludedRows, setOutlierExcludedRows] = useState({});

  const [missingCellsPage, setMissingCellsPage] = useState(1);
  const MISSING_CELLS_PER_PAGE = 10;

  // --------------------------------------------------
  // SCHEMA VALIDATION
  // --------------------------------------------------

  const [schemaSelections, setSchemaSelections] = useState({});
  const [schemaResults, setSchemaResults] = useState({});
  const [schemaLoading, setSchemaLoading] = useState({});

  // --------------------------------------------------
  // COLUMN MANAGEMENT
  // --------------------------------------------------

  const [columnManagerOpen, setColumnManagerOpen] = useState(false);

  const [newColumn, setNewColumn] = useState({
    name: "",
    type: "fixed",
    value: "",
    start: "1",
    step: "1",
    startDate: "",
    interval: "daily",
    formula: "",
  });

  const [renameDrafts, setRenameDrafts] = useState({});

  // --------------------------------------------------
  // GENERAL UI STATE
  // --------------------------------------------------

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [activityTasks, setActivityTasks] = useState([]);
  const [schemaMismatchPages, setSchemaMismatchPages] = useState({});

  const [currentPage, setCurrentPage] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("datalens_theme") === "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? "dark" : "light";
    localStorage.setItem("datalens_theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function navigateToSection(sectionId) {
    setCurrentPage("dashboard");
    window.setTimeout(
      () =>
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      50,
    );
  }

  const cleaningPanelRef = useRef(null);

  // --------------------------------------------------
  // OPEN DATA EXPLORER
  // --------------------------------------------------

  const [openDataQuery, setOpenDataQuery] = useState("transport");
  const [openDataResults, setOpenDataResults] = useState([]);
  const [openDataTotal, setOpenDataTotal] = useState(0);
  const [openDataLoading, setOpenDataLoading] = useState(false);
  const [openDataError, setOpenDataError] = useState("");

  // --------------------------------------------------
  // NON-BLOCKING TASK ACTIVITY
  // --------------------------------------------------
  function startActivityTask(label) {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setActivityTasks((previous) =>
      [{ id, label, progress: 8, status: "running" }, ...previous].slice(0, 5),
    );
    return id;
  }

  function updateActivityTask(id, progress, label) {
    setActivityTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? {
              ...task,
              progress: Math.max(task.progress, Math.min(95, progress)),
              ...(label ? { label } : {}),
            }
          : task,
      ),
    );
  }

  function finishActivityTask(id, success = true, errorLabel = "") {
    setActivityTasks((previous) =>
      previous
        .map((task) =>
          task.id === id
            ? {
                ...task,
                progress: success ? 100 : task.progress,
                status: success ? "complete" : "error",
                errorLabel,
              }
            : task,
        )
        .slice(0, 5),
    );
  }

  // --------------------------------------------------
  // API HELPER
  // --------------------------------------------------

  async function apiRequest(path, options = {}) {
    const headers = {
      ...(options.headers || {}),
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });

    const contentType = response.headers.get("content-type") || "";

    if (!response.ok) {
      let errorMessage = "Something went wrong";

      if (contentType.includes("application/json")) {
        const data = await response.json();
        errorMessage = data.message || errorMessage;
      } else {
        errorMessage = await response.text();
      }

      throw new Error(errorMessage);
    }

    return response;
  }

  // --------------------------------------------------
  // LOAD DATASETS WITH SERVER PAGINATION
  // --------------------------------------------------

  async function loadDatasets(page = datasetPage) {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(DATASET_PAGE_SIZE),
        dateField: dateFilterField,
        sortOrder: datasetSortOrder,
      });

      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);

      const response = await apiRequest(`/api/datasets?${params.toString()}`);

      const data = await response.json();

      setDatasets(data.datasets || []);

      setDatasetPage(data.pagination?.page || page);
      setDatasetTotalPages(data.pagination?.totalPages || 1);
      setDatasetTotal(data.pagination?.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadDatasets(1);
    }
  }, [token, dateFilterField, dateFrom, dateTo, datasetSortOrder]);

  useEffect(() => {
    if (selectedDataset && cleaningPanelRef.current) {
      cleaningPanelRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedDataset]);

  // --------------------------------------------------
  // DATASET PAGINATION
  // --------------------------------------------------

  function goToDatasetPage(page) {
    const nextPage = Math.max(1, Math.min(datasetTotalPages, Number(page) || 1));

    setDatasetPage(nextPage);
    loadDatasets(nextPage);
  }

  const missingCells = cleaningPreview?.missingCells || [];

  const missingCellsTotalPages = Math.max(
    1,
    Math.ceil(missingCells.length / MISSING_CELLS_PER_PAGE),
  );

  const paginatedMissingCells = missingCells.slice(
    (missingCellsPage - 1) * MISSING_CELLS_PER_PAGE,
    missingCellsPage * MISSING_CELLS_PER_PAGE,
  );

  const missingCellsStart = missingCells.length
    ? (missingCellsPage - 1) * MISSING_CELLS_PER_PAGE + 1
    : 0;

  const missingCellsEnd = Math.min(missingCellsPage * MISSING_CELLS_PER_PAGE, missingCells.length);

  const filteredDatasets = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return datasets;

    return datasets.filter((dataset) => (dataset.name || "").toLowerCase().includes(search));
  }, [datasets, searchTerm]);

  // --------------------------------------------------
  // AUTHENTICATION
  // --------------------------------------------------

  async function handleAuth(event) {
    event.preventDefault();

    setAuthLoading(true);
    setError("");

    try {
      const endpoint = authMode === "login" ? "/api/auth/login" : "/api/auth/register";

      const body =
        authMode === "login"
          ? {
              email: authForm.email,
              password: authForm.password,
            }
          : authForm;

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      sessionStorage.setItem("datalens_token", data.token);
      sessionStorage.setItem("datalens_user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);

      setAuthForm({
        name: "",
        email: "",
        password: "",
      });

      setMessage("Welcome to DataLens.");
    } catch (err) {
      setError(err.message);
    } finally {
      setAuthLoading(false);
    }
  }

  function logout() {
    sessionStorage.removeItem("datalens_token");
    sessionStorage.removeItem("datalens_user");

    setToken("");
    setUser(null);
    setDatasets([]);
    setSelectedDataset(null);
    setCleaningPreview(null);
    setMissingCellsPage(1);
    setVersions([]);
    setSelectedVersion(null);
    setCurrentPage("dashboard");

    setMessage("");
    setError("");
  }

  // --------------------------------------------------
  // CSV UPLOAD
  // --------------------------------------------------

  async function handleFileUpload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    setError("");
    setMessage("");

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    const taskId = startActivityTask(`Uploading ${file.name}`);

    try {
      const response = await apiRequest("/api/datasets/upload", {
        method: "POST",
        body: formData,
      });

      updateActivityTask(taskId, 72, "Analysing uploaded dataset");
      const data = await response.json();

      setMessage(data.message || "Dataset uploaded successfully.");

      setDateFilterField("uploaded");
      setDateFrom("");
      setDateTo("");
      setSearchTerm("");

      await loadDatasets(1);
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  // --------------------------------------------------
  // OPEN DATASET REVIEW
  // --------------------------------------------------

  async function openCleaningPreview(dataset) {
    setSelectedDataset(dataset);
    setCleaningPreview(null);
    setVersions([]);
    setSelectedVersion(null);

    setSchemaResults({});
    setSchemaSelections({});
    setSchemaLoading({});

    setInvalidExcludedRows({});
    setOutlierExcludedRows({});

    setIssuePages({
      missing: 1,
      invalid: 1,
      outlier: 1,
    });

    setIssueViewAllRows({
      missing: false,
      invalid: false,
      outlier: false,
    });

    setError("");
    setMessage("");

    try {
      const [previewResponse, versionsResponse, detailResponse] = await Promise.all([
        apiRequest(`/api/datasets/${dataset._id}/cleaning-preview`),
        apiRequest(`/api/datasets/${dataset._id}/versions`),
        apiRequest(`/api/datasets/${dataset._id}`),
      ]);

      const previewData = await previewResponse.json();
      const versionsData = await versionsResponse.json();
      const detailData = await detailResponse.json();

      const preview = previewData.preview;

      setSelectedDataset(detailData.dataset || dataset);
      setCleaningPreview(preview);

      const missingColumns = preview.missingColumns || [];
      const schemaColumns = preview.schemaColumns || [];
      const outlierColumns = preview.outlierColumns || [];

      setMissingSectionOpen(missingColumns.length > 0);
      setInvalidSectionOpen(schemaColumns.length > 0);
      setOutlierSectionOpen(outlierColumns.length > 0);

      setSelectedIssueColumn({
        missing: missingColumns[0]?.column || "",
        invalid: schemaColumns[0]?.column || "",
        outlier: outlierColumns[0]?.column || "",
      });

      const initialMissingStrategies = {};

      missingColumns.forEach((item) => {
        const available = item.availableStrategies || [];

        const suggestedMethod = available.some((option) => option.value === item.suggestedMethod)
          ? item.suggestedMethod
          : available[0]?.value || "keep";

        initialMissingStrategies[item.column] = {
          method: suggestedMethod,
          value: "",
        };
      });

      setColumnStrategies(initialMissingStrategies);

      const initialInvalidStrategies = {};

      schemaColumns.forEach((item) => {
        initialInvalidStrategies[item.column] = {
          method: "keep",
          expectedType: EXPECTED_TYPES.includes(item.inferredType) ? item.inferredType : "",
          value: "",
        };
      });

      setInvalidStrategies(initialInvalidStrategies);

      const initialOutlierStrategies = {};

      outlierColumns.forEach((item) => {
        initialOutlierStrategies[item.column] = {
          method: "keep",
          value: "",
          lowerBound: item.lowerBound ?? null,
          upperBound: item.upperBound ?? null,
        };
      });

      setOutlierStrategies(initialOutlierStrategies);

      const sortedVersions = [...(versionsData.versions || [])].sort(
        (a, b) => b.versionNumber - a.versionNumber,
      );

      setVersions(sortedVersions);
      setSelectedVersion(sortedVersions[0] || null);
    } catch (err) {
      setError(err.message);
    }
  }

  // --------------------------------------------------
  // REFRESH SELECTED DATASET
  // --------------------------------------------------

  async function refreshSelectedDataset() {
    if (!selectedDataset) return;

    const datasetId = selectedDataset._id;

    const [datasetResponse, previewResponse, versionsResponse] = await Promise.all([
      apiRequest(`/api/datasets/${datasetId}`),
      apiRequest(`/api/datasets/${datasetId}/cleaning-preview`),
      apiRequest(`/api/datasets/${datasetId}/versions`),
    ]);

    const datasetData = await datasetResponse.json();
    const previewData = await previewResponse.json();
    const versionsData = await versionsResponse.json();

    const refreshedDataset = datasetData.dataset;

    setSelectedDataset(refreshedDataset);
    setCleaningPreview(previewData.preview);
    setMissingCellsPage(1);

    const sorted = [...(versionsData.versions || [])].sort(
      (a, b) => b.versionNumber - a.versionNumber,
    );

    setVersions(sorted);
    setSelectedVersion(sorted[0] || null);

    setSchemaResults({});
    setSchemaSelections({});

    await loadDatasets(datasetPage);
  }

  // --------------------------------------------------
  // SCHEMA VALIDATION
  // --------------------------------------------------

  // Shared row helpers used by schema, missing-cell and issue tables.
  const datasetColumns = selectedDataset?.columns || [];
  const getRecordForRow = (rowNumber) => selectedDataset?.records?.[Number(rowNumber) - 2] || {};

  async function validateSchema(column) {
    if (!selectedDataset) return;

    const profile = selectedDataset.profile?.find((item) => item.column === column);

    const expectedType =
      schemaSelections[column] ||
      (EXPECTED_TYPES.includes(profile?.inferredType) ? profile.inferredType : "");

    if (!expectedType) {
      setError("Please select an expected data type first.");
      return;
    }

    setSchemaSelections((previous) => ({
      ...previous,
      [column]: expectedType,
    }));

    setSchemaLoading((previous) => ({
      ...previous,
      [column]: true,
    }));

    setError("");

    try {
      const response = await apiRequest(`/api/datasets/${selectedDataset._id}/validate-schema`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          column,
          expectedType,
        }),
      });

      const data = await response.json();

      setSchemaResults((previous) => ({
        ...previous,
        [column]: data.validation,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSchemaLoading((previous) => ({
        ...previous,
        [column]: false,
      }));
    }
  }

  // --------------------------------------------------
  // ISSUE PAGINATION HELPERS
  // --------------------------------------------------

  function setIssueColumn(type, column) {
    setSelectedIssueColumn((previous) => ({
      ...previous,
      [type]: column,
    }));

    setIssuePages((previous) => ({
      ...previous,
      [type]: 1,
    }));

    setIssuePageInputs((previous) => ({
      ...previous,
      [type]: "",
    }));

    setIssueViewAllRows((previous) => ({
      ...previous,
      [type]: false,
    }));
  }

  function goToIssuePage(type, page, totalPages) {
    const nextPage = Math.max(1, Math.min(totalPages, Number(page) || 1));

    setIssuePages((previous) => ({
      ...previous,
      [type]: nextPage,
    }));

    setIssuePageInputs((previous) => ({
      ...previous,
      [type]: "",
    }));
  }

  function getPaginatedRows(rows, type) {
    const page = issuePages[type] || 1;
    const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

    const safePage = Math.min(page, totalPages);

    const start = (safePage - 1) * PAGE_SIZE;

    return {
      rows: rows.slice(start, start + PAGE_SIZE),
      page: safePage,
      totalPages,
      totalRows: rows.length,
      startRow: rows.length ? start + 1 : 0,
      endRow: Math.min(start + PAGE_SIZE, rows.length),
    };
  }

  function renderPagination(type, pagination) {
    const { page, totalPages, totalRows, startRow, endRow } = pagination;

    if (totalRows <= PAGE_SIZE) return null;

    const visiblePages = [];

    for (let number = Math.max(1, page - 2); number <= Math.min(totalPages, page + 2); number++) {
      visiblePages.push(number);
    }

    return (
      <div className="issue-pagination">
        <span className="pagination-summary">
          Showing {startRow}–{endRow} of {totalRows}
        </span>

        <div className="pagination-controls">
          <button
            type="button"
            className="pagination-arrow"
            disabled={page === 1}
            onClick={() => goToIssuePage(type, page - 1, totalPages)}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {visiblePages[0] > 1 && (
            <>
              <button
                type="button"
                className="pagination-number"
                onClick={() => goToIssuePage(type, 1, totalPages)}
              >
                1
              </button>
              {visiblePages[0] > 2 && <span>…</span>}
            </>
          )}

          {visiblePages.map((number) => (
            <button
              type="button"
              key={number}
              className={`pagination-number ${number === page ? "active" : ""}`}
              onClick={() => goToIssuePage(type, number, totalPages)}
            >
              {number}
            </button>
          ))}

          {visiblePages[visiblePages.length - 1] < totalPages && (
            <>
              {visiblePages[visiblePages.length - 1] < totalPages - 1 && <span>…</span>}
              <button
                type="button"
                className="pagination-number"
                onClick={() => goToIssuePage(type, totalPages, totalPages)}
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            type="button"
            className="pagination-arrow"
            disabled={page === totalPages}
            onClick={() => goToIssuePage(type, page + 1, totalPages)}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <form
          className="pagination-jump"
          onSubmit={(event) => {
            event.preventDefault();
            goToIssuePage(type, issuePageInputs[type], totalPages);
          }}
        >
          <label>
            Go to
            <input
              type="number"
              min="1"
              max={totalPages}
              value={issuePageInputs[type]}
              onChange={(event) =>
                setIssuePageInputs((previous) => ({
                  ...previous,
                  [type]: event.target.value,
                }))
              }
              placeholder={String(page)}
            />
          </label>
          <button type="submit" className="secondary-button">
            Go
          </button>
        </form>
      </div>
    );
  }

  // --------------------------------------------------
  // CLEANING ACTION
  // --------------------------------------------------

  async function applyCleaning() {
    if (!selectedDataset) return;

    setCleaning(true);
    setError("");
    setMessage("");
    const taskId = startActivityTask(`Cleaning ${selectedDataset.name}`);

    try {
      const response = await apiRequest(`/api/datasets/${selectedDataset._id}/clean`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          columnStrategies,

          invalidStrategies: Object.fromEntries(
            Object.entries(invalidStrategies).map(([column, strategy]) => [
              column,
              {
                ...strategy,
                excludedRows: invalidExcludedRows[column] || [],
              },
            ]),
          ),

          outlierStrategies: Object.fromEntries(
            Object.entries(outlierStrategies).map(([column, strategy]) => [
              column,
              {
                ...strategy,
                excludedRows: outlierExcludedRows[column] || [],
              },
            ]),
          ),

          removeDuplicates: true,
        }),
      });

      updateActivityTask(taskId, 70, "Refreshing quality profile and version history");
      const data = await response.json();

      setMessage(`Cleaning complete. Version ${data.version.versionNumber} created.`);

      await refreshSelectedDataset();
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    } finally {
      setCleaning(false);
    }
  }

  // --------------------------------------------------
  // DATASET DELETION
  // --------------------------------------------------

  async function deleteSelectedDataset(dataset = selectedDataset) {
    if (!dataset) return;

    const confirmed = window.confirm(
      `Delete "${dataset.name}" and all its version history? This cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingDataset(true);
    setError("");

    try {
      await apiRequest(`/api/datasets/${dataset._id}`, { method: "DELETE" });

      if (selectedDataset?._id === dataset._id) {
        setSelectedDataset(null);
        setCleaningPreview(null);
        setVersions([]);
        setSelectedVersion(null);
      }

      setMessage(`"${dataset.name}" and its version history were deleted.`);

      await loadDatasets(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingDataset(false);
    }
  }

  // --------------------------------------------------
  // COLUMN MANAGEMENT
  // --------------------------------------------------

  async function runColumnOperation(path, body, successMessage) {
    if (!selectedDataset) return;

    setError("");
    setMessage("");
    const taskId = startActivityTask(successMessage.replace(/\.$/, ""));

    try {
      const response = await apiRequest(`/api/datasets/${selectedDataset._id}/columns/${path}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      setMessage(`${successMessage} New version ${data.versionNumber} created.`);

      updateActivityTask(taskId, 75, "Refreshing dataset and version history");
      await refreshSelectedDataset();
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    }
  }

  async function addSchemaColumn(event) {
    event.preventDefault();

    await runColumnOperation(
      "add",
      {
        ...newColumn,
        name: newColumn.name.trim(),
      },
      "Column added.",
    );

    setNewColumn({
      name: "",
      type: "fixed",
      value: "",
      start: "1",
      step: "1",
      startDate: "",
      interval: "daily",
      formula: "",
    });
  }

  async function renameSchemaColumn(oldName) {
    const newName = (renameDrafts[oldName] || oldName).trim();

    if (!newName || newName === oldName) return;

    await runColumnOperation("rename", { oldName, newName }, "Column renamed.");
  }

  async function removeSchemaColumn(column) {
    const confirmed = window.confirm(
      `Remove "${column}" from the active dataset? Its values will be archived and can be restored.`,
    );

    if (!confirmed) return;

    await runColumnOperation("remove", { column }, "Column removed.");
  }

  async function restoreSchemaColumn(column) {
    await runColumnOperation("restore", { column }, "Column restored.");
  }

  // --------------------------------------------------
  // CSV EXPORT
  // --------------------------------------------------

  async function exportDataset(dataset, version) {
    const taskId = startActivityTask(
      `Preparing ${version ? `version ${version}` : "current dataset"} download`,
    );
    try {
      setError("");

      const query = version ? `?version=${version}` : "";

      const response = await apiRequest(`/api/datasets/${dataset._id}/export${query}`);

      updateActivityTask(taskId, 78, "Preparing CSV file");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      link.download = version
        ? `${dataset.name}-version-${version}.csv`
        : `${dataset.name}-current.csv`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      setMessage("CSV download started.");
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    }
  }

  // --------------------------------------------------
  // OPEN DATA SEARCH
  // --------------------------------------------------

  async function searchOpenData(event) {
    event.preventDefault();

    if (openDataQuery.trim().length < 2) {
      setOpenDataError("Enter at least 2 characters.");
      return;
    }

    setOpenDataLoading(true);
    setOpenDataError("");
    setOpenDataResults([]);

    try {
      const response = await apiRequest(
        `/api/open-data/search?q=${encodeURIComponent(openDataQuery)}&rows=8`,
      );

      const data = await response.json();

      setOpenDataResults(data.datasets || []);
      setOpenDataTotal(data.total || 0);
    } catch (err) {
      setOpenDataError(err.message);
    } finally {
      setOpenDataLoading(false);
    }
  }

  // --------------------------------------------------
  // DASHBOARD METRICS
  // --------------------------------------------------

  const totalRows = datasets.reduce((sum, item) => sum + (item.rowCount || 0), 0);

  const totalIssues = datasets.reduce(
    (sum, item) =>
      sum +
      (item.issueSummary?.missingValues || 0) +
      (item.issueSummary?.duplicateRows || 0) +
      (item.issueSummary?.invalidValues || 0),
    0,
  );

  const averageScore = datasets.length
    ? (datasets.reduce((sum, item) => sum + (item.qualityScore || 0), 0) / datasets.length).toFixed(
        1,
      )
    : "0.0";

  const highQualityCount = datasets.filter((dataset) => dataset.qualityScore >= 95).length;

  const savedMetrics = selectedDataset?.qualityMetrics || {};

  const datasetMetrics = {
    completeness: typeof savedMetrics.completeness === "number" ? savedMetrics.completeness : null,

    uniqueness: typeof savedMetrics.uniqueness === "number" ? savedMetrics.uniqueness : null,

    schemaValidity:
      typeof savedMetrics.schemaCompliance === "number" ? savedMetrics.schemaCompliance : null,
  };

  const assessedDimensions = [
    datasetMetrics.completeness,
    datasetMetrics.uniqueness,
    datasetMetrics.schemaValidity,
  ].filter((value) => typeof value === "number" && Number.isFinite(value));

  const consistentDatasetScore = assessedDimensions.length
    ? assessedDimensions.reduce((sum, value) => sum + value, 0) / assessedDimensions.length
    : (selectedDataset?.qualityScore ?? null);

  function getStatus(score) {
    if (score >= 95) return "Excellent";
    if (score >= 85) return "Good";
    return "Needs review";
  }

  // --------------------------------------------------
  // AUTHENTICATION SCREEN
  // --------------------------------------------------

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

  // --------------------------------------------------
  // MAIN APPLICATION
  // --------------------------------------------------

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
