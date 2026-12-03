# DataLens Code Map

Use this document to find any feature quickly: **UI → hook (client logic) → API route → controller → service/util → model**.
Paths are relative to the repository root. `client/src` = React app, `server/src` = Express API.

## 1. Architecture at a glance

```
Browser (React + Vite)                          Express API (Node)                       MongoDB
components/*.jsx  (what you see)   HTTP/JSON    routes/*.js  (URL → controller)
   │ props                         ─────────►    middleware/authMiddleware (JWT check)
hooks/*.js  (state + logic)        Bearer JWT    controllers/**  (request/response)
   │ apiRequest() in useApi.js                    services/**, utils/** (business logic)  ──► models/*.js (Mongoose)
App.jsx wires hooks → pages/components
```

| Layer | Folder | Responsibility |
|---|---|---|
| Entry | `client/src/main.jsx`, `client/src/App.jsx` | Mounts React; `App.jsx` calls every hook and routes between pages |
| Pages / UI | `client/src/components/{pages,layout,dashboard,dataset,cleaning,issues,common}` | Presentational components only |
| Client logic | `client/src/hooks/` | State (`use*State`) and actions (`useAuth`, `useDatasets…`) |
| Client config | `client/src/constants/index.js` | `API_URL`, page sizes, expected types, `SUPPORT_EMAIL` |
| Styles | `client/src/styles/*.css` | Imported in order from `App.jsx` (later files override earlier) |
| API entry | `server/src/server.js` | helmet, CORS, JSON parser, routes, health check, 404/error handlers |
| Routes | `server/src/routes/` | URL → controller mapping |
| Controllers | `server/src/controllers/` | `dataset/*`, `cleaning/*`, `authController`, `openDataController` (aggregated by `datasetController.js` / `cleaningController.js`) |
| Services | `server/src/services/` | `profiling/*`, `cleaning/*`, `datasetService`, `profilingService` (facade) |
| Utils | `server/src/utils/` | Pure helpers: formulas, column validation, strategies, math |
| Models | `server/src/models/` | `User`, `Dataset`, `DatasetVersion` |
| Config | `server/src/config/db.js` | MongoDB connection |

## 2. Feature → code (the main table)

### 2.1 Authentication

| Question | Where |
|---|---|
| **Login / register screen (UI)** | `client/src/components/pages/AuthPage.jsx` |
| **Login logic (client)** | `client/src/hooks/useAuth.js` → `handleAuth()` posts to `/api/auth/login` or `/api/auth/register`; then stores the token |
| Auth form state, token, user | `client/src/hooks/useAuthState.js` (token & user restored from `sessionStorage`) |
| **Login API route** | `server/src/routes/authRoutes.js` → `POST /api/auth/login`, `POST /api/auth/register` |
| **Login backend logic** | `server/src/controllers/authController.js` → `exports.login` (line ~85): finds user, `bcrypt.compare` (line ~107), returns JWT |
| Register backend logic | same file → `exports.register` (line ~15): validation (password ≥ 8 chars, line ~26), duplicate check, hashing, create user |
| **Where the password is hashed** | `authController.js` line ~46: `bcrypt.hash(password, 12)` (bcryptjs, 12 salt rounds) before saving |
| Where the hash is stored / hidden | `server/src/models/User.js` — `password` field has `select: false` so it is never returned by default queries |
| **JWT creation** | `authController.js` top: `jwt.sign(..., { expiresIn: "1d" })` using `JWT_SECRET` |
| **Route protection (JWT verification)** | `server/src/middleware/authMiddleware.js` → `protect()` verifies `Authorization: Bearer <token>` with `jwt.verify` and loads the user; returns 401 otherwise |
| Which routes are protected | `datasetRoutes.js` and `openDataRoutes.js` call `router.use(protect)`; auth routes are public |
| Token sent on every request | `client/src/hooks/useApi.js` → `apiRequest()` adds `Authorization: Bearer <token>` |
| Token storage / logout | `useAuth.js` → `sessionStorage` keys `datalens_token`, `datalens_user`; `logout()` clears them |
| Logout button | `client/src/components/layout/Sidebar.jsx` (bottom profile area) |
| Per-user data isolation | Every dataset has an `owner`; queries filter by it (`services/datasetService.js` → `findOwnedDataset`, `cleaning/versionService.js` → `findDataset`) |

### 2.2 Dataset upload, list, details, delete

| Feature | UI | Client logic | API | Server logic |
|---|---|---|---|---|
| Upload CSV | `dashboard/PageHeading.jsx` (Upload button) | `hooks/useDatasetActions.js` → `handleFileUpload` | `POST /api/datasets/upload` | `controllers/dataset/uploadController.js` (multer from `middleware/uploadMiddleware.js`, parse with PapaParse, profile, save) |
| Dataset list, search, filters, sort | `dashboard/DatasetTable.jsx`, `DatasetFilters.jsx` | `hooks/useDatasetList.js` (`loadDatasets`, `filteredDatasets`), state in `useDatasetState.js` | `GET /api/datasets` | `controllers/dataset/listController.js` |
| Pagination | `dashboard/DatasetPagination.jsx` | `useDatasetList.js` → `goToDatasetPage` | same (page query) | `listController.js` |
| Open one dataset | `DatasetTable.jsx` row action → `dataset/DatasetReview.jsx` | `hooks/useCleaningPreview.js` → `openCleaningPreview` | `GET /api/datasets/:id`, `GET /api/datasets/:id/cleaning-preview` | `controllers/dataset/detailController.js`, `controllers/cleaning/previewController.js` |
| Delete dataset | Delete button in `DatasetTable.jsx` | `useDatasetActions.js` → `deleteSelectedDataset` | `DELETE /api/datasets/:id` | `detailController.js` → `deleteDataset` |

### 2.3 Data profiling and quality score

| Question | Where |
|---|---|
| Entry point (profile a whole dataset) | `server/src/services/profiling/datasetProfile.js` → `profileDataset` |
| Per-column profile (type, stats, missing, duplicates) | `services/profiling/columnProfile.js` |
| Value classification (numeric/date/boolean/text, "is missing") | `services/profiling/valueTypes.js` (`classifyValue`, `isMissing`, `detectType`) |
| Statistics (median, mode, percentile, mean/std) | `services/profiling/statistics.js` |
| **Outlier detection (IQR)** | `services/profiling/outliers.js` → `detectOutliers` |
| **Quality score & ML-readiness** | `services/profiling/assessment.js` → `calculateDatasetAssessment`; stored via `services/datasetService.js` → `applyAssessment` |
| Schema type check for one column | `services/profiling/schemaValidation.js` |
| Public import facade | `services/profilingService.js` (re-exports everything above) |
| Dashboard cards and charts | `dashboard/MetricsGrid.jsx`, `QualityOverview.jsx` (ring), `QualityDistribution.jsx` (bands), `DashboardInsights.jsx` (per-dataset bars); numbers computed in `hooks/useDashboardMetrics.js` |
| Dataset health panel | `dataset/DatasetHealth.jsx` |

### 2.4 Data cleaning (the core workflow)

All cleaning UI lives in `components/cleaning/` and is assembled in `CleaningSections.jsx`, opened from `dataset/DatasetReview.jsx`.

| Step | UI | Client logic | Server logic |
|---|---|---|---|
| **Preview (what's wrong)** | whole cleaning panel | `useCleaningPreview.js` | `GET /api/datasets/:id/cleaning-preview` → `controllers/cleaning/previewController.js` (builds missing / invalid / outlier lists) |
| **Missing value treatment** | `MissingCellsOverview.jsx`, `MissingTreatment.jsx` | strategies in `useCleaningState.js` (`columnStrategies`); paging in `useMissingCells.js` | replacement values: `utils/cleaningStrategies.js` → `calculateReplacement`; `services/cleaning/replacements.js` |
| **Invalid value treatment (type mismatches)** | `InvalidExplorer.jsx`, `InvalidControls.jsx`, table `issues/IssueRowsTable.jsx` | `invalidStrategies`, `invalidExcludedRows` in `useCleaningState.js`; paging `useIssuePaging.jsx` | `utils/cleaningStrategies.js` → `isValidForType`; `services/cleaning/treatments.js` |
| **Outlier treatment** | `OutlierExplorer.jsx`, `OutlierControls.jsx`, `IssueRowsTable.jsx` | `outlierStrategies`, `outlierExcludedRows` | `services/cleaning/outlierRows.js` (custom bounds or IQR), `treatments.js` |
| Manual schema → invalid list | `SchemaTypeValidation.jsx` (Validate column) | `useSchemaValidation.js` → `syncInvalidTreatment` | `POST /api/datasets/:id/validate-schema` → `controllers/dataset/schemaController.js`, `utils/columnValidation.js` |
| Strategy validation (rejects bad input) | — | — | `services/cleaning/strategyValidation.js`, `utils/cleaningStrategies.js` |
| Drop rows ("Remove affected rows") | treatment dropdown | — | `services/cleaning/rowRemoval.js` → `collectRowsToRemove` |
| Duplicate removal (always on) | no UI toggle; `removeDuplicates: true` is sent in `hooks/useCleaningActions.js` | — | `services/cleaning/treatments.js` → `removeDuplicateRows` |
| **Apply cleaning** | `ApplyCleaning.jsx` | `hooks/useCleaningActions.js` → `applyCleaning` | `POST /api/datasets/:id/clean` → `controllers/cleaning/applyController.js` (orchestrates the services above, creates a new version) |

### 2.5 Column management (schema editing)

| Feature | UI | Client logic | API | Server |
|---|---|---|---|---|
| Add / rename / remove / restore column | `SchemaColumnManager.jsx`, `SchemaAddForm.jsx`, `SchemaColumnList.jsx` | `hooks/useSchemaColumns.js` | `POST /api/datasets/:id/columns/{add,rename,rename-all,remove,restore}` | `controllers/dataset/{addColumn,renameColumn,renameAllColumns,removeColumn,restoreColumn}Controller.js` |
| Computed column formulas | `SchemaAddForm.jsx` | — | add | `utils/formulaEvaluator.js` |
| Column-name rules | — | — | all | `utils/columnValidation.js` → `validateColumnName` |

### 2.6 Versions, history and export

| Feature | UI | Client | API | Server |
|---|---|---|---|---|
| Version history | `dataset/VersionHistory.jsx`, `VersionsTable.jsx`, `VersionDetails.jsx` | `useDatasetState.js` (`versions`), `useCleaningPreview.js` | `GET /api/datasets/:id/versions` | `controllers/cleaning/versionsController.js` |
| Snapshot on each change | — | — | — | `services/cleaning/versionService.js` → `createOriginalVersionIfMissing`, `createVersionSnapshot`; model `models/DatasetVersion.js` |
| Delete a version | no UI yet (API only) | — | `DELETE /api/datasets/:id/versions/:versionId` | `controllers/cleaning/deleteVersionController.js` |
| Download CSV (current / a version) | `dataset/ExportActions.jsx` (and any version download buttons wired to `exportDataset`) | `useDatasetActions.js` → `exportDataset` | `GET /api/datasets/:id/export` | `controllers/cleaning/exportController.js` (`Papa.unparse`, `text/csv`) |

### 2.7 Other pages and UI pieces

| Feature | Where |
|---|---|
| Sidebar navigation | `components/layout/Sidebar.jsx` |
| Top bar + dark/light toggle | `layout/Topbar.jsx`; theme state in `hooks/useUiState.js` (`localStorage` key `datalens_theme`); dark styles `styles/dark-theme.css` |
| Page routing (dashboard / reports / open-data / settings / help) | `App.jsx` (`currentPage` from `useUiState.js`) |
| Reports page | `pages/ReportsPage.jsx` |
| **Open Data explorer (data.gov.ie)** | UI `pages/OpenDataPage.jsx`; logic `hooks/useOpenData.js`; API `GET /api/open-data/search`; server `controllers/openDataController.js` (calls `https://data.gov.ie/api/3/action/package_search`) |
| Settings page | `pages/SettingsPage.jsx` |
| **Help & support (contact email)** | `pages/HelpPage.jsx`; the address is `SUPPORT_EMAIL` in `client/src/constants/index.js` — change it there |
| **Background task popup (bottom-right)** | `layout/ActivityTray.jsx`, styles `styles/task-dock.css`, task state `hooks/useActivityTasks.js` |
| Footer | `layout/Footer.jsx` |

## 3. Infrastructure and security

| Topic | Where |
|---|---|
| **CORS** | `server/src/server.js` — allowed origins from `CLIENT_URL` (comma-separated), default `http://localhost:5173` |
| Security headers | `server.js` → `helmet()` |
| Rate limiting | `server.js` → `express-rate-limit` (100 requests / 15 min). Note: it is registered *after* the API routes, so it currently only covers `/api/health` and the 404 handler; move it above the `app.use("/api/...")` lines to protect the API |
| Body size limit | `server.js` → `express.json({ limit: "1mb" })`; CSV upload size handled by multer in `middleware/uploadMiddleware.js` (CSV only, memory storage) |
| **MongoDB connection** | `server/src/config/db.js` (`MONGODB_URI`, exits on failure) |
| Environment variables | Server: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `PORT`, `NODE_ENV`. Client: `VITE_API_URL` |
| Health check | `GET /api/health` in `server.js` |
| Frontend production server | `client/server.js` (serves `client/dist`, SPA fallback) — used for container/Cloud Run deployment |
| Data models | `models/User.js` (name, email unique, hashed password), `models/Dataset.js` (records, columns, profile, scores, owner), `models/DatasetVersion.js` (snapshot + metrics per version) |

## 4. "Where is …?" quick answers

| Question | Answer |
|---|---|
| Where is the password hashed? | `server/src/controllers/authController.js`, `bcrypt.hash(password, 12)` in `register` |
| How is a login verified? | `authController.js` → `login` → `bcrypt.compare`, then `jwt.sign` |
| How does the server know who I am? | `middleware/authMiddleware.js` → `protect` reads the Bearer token |
| Where is the login page? | `client/src/components/pages/AuthPage.jsx` (logic in `hooks/useAuth.js`) |
| Where is the token kept in the browser? | `sessionStorage` (`datalens_token`) via `useAuth.js` / `useAuthState.js` |
| Where are quality scores calculated? | `server/src/services/profiling/assessment.js` |
| Where are outliers found? | `services/profiling/outliers.js` (IQR) and `services/cleaning/outlierRows.js` (custom limits) |
| Where does "remove duplicates" happen? | `services/cleaning/treatments.js` → `removeDuplicateRows` |
| Where is the cleaning actually applied? | `controllers/cleaning/applyController.js` |
| Where are previous versions stored? | `models/DatasetVersion.js` via `services/cleaning/versionService.js` |
| Where is CSV export generated? | `controllers/cleaning/exportController.js` |
| Where do I change the API URL? | `VITE_API_URL` env var (read in `client/src/constants/index.js`) |
| Where do I change the support email? | `SUPPORT_EMAIL` in `client/src/constants/index.js` |
| Where do I change allowed origins? | `CLIENT_URL` env var, used in `server/src/server.js` |
| Where is the invalid/outlier table? | `client/src/components/issues/IssueRowsTable.jsx` (styles `styles/issue-tables.css`) |

## 5. End-to-end example: "Clean an uploaded CSV"

1. **Upload** — `PageHeading.jsx` → `useDatasetActions.handleFileUpload` → `POST /api/datasets/upload` → `uploadController` parses the CSV, runs `profileDataset`, computes the score and stores a `Dataset`.
2. **Open** — `DatasetTable.jsx` → `useCleaningPreview.openCleaningPreview` → `GET /:id/cleaning-preview` (`previewController`).
3. **Choose treatments** — `MissingTreatment`, `InvalidExplorer`, `OutlierExplorer` update strategies in `useCleaningState`.
4. **Apply** — `ApplyCleaning.jsx` → `useCleaningActions.applyCleaning` → `POST /:id/clean` → `applyController` runs `validateAllStrategies → computeReplacements → detectOutlierRows → collectRowsToRemove → applyValueTreatments → applyOutlierTreatments → removeDuplicateRows`, then `createVersionSnapshot`.
5. **Review / download** — `VersionHistory.jsx` and `ExportActions.jsx` → `exportController`.
