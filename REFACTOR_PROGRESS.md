# Refactor progress (branch: refactor/modular-ui-fixes, based on LocalVsCode)

Read this first when resuming work. Update it with every commit.

## Done
- [x] Branch created from `LocalVsCode`.
- [x] UI fix: invalid-value and outlier row tables now share `client/src/components/issues/IssueRowsTable.jsx`
      (sticky Exclude/Row columns, highlighted problem cells, direction column for outliers, dark mode)
      with styles in `client/src/styles/issue-tables.css`.

- [x] UI round 2: issue explorer layout bug (3-col grid on `.column-cleaning-section`) fixed; schema validation 4 cards/row; filters grid no overflow; sidebar buttons transparent; quick insights + next steps replaced by quality distribution chart; collapsible `ActivityTray` dock (`styles/task-dock.css`); help email from `SUPPORT_EMAIL` in `client/src/constants/index.js`.

## Pending (in order)
- [x] client: constants + MetricCard extracted.
- [x] client: JSX split into components under `client/src/components/{layout,dashboard,dataset,cleaning,pages}` (App.jsx ~1700 lines of state/logic remain).
- [x] client: App state/logic extracted into `client/src/hooks/` (18 hooks).
- [x] client: AuthPage, DashboardPage, DatasetReview, CleaningSections, ActivityTray extracted. App.jsx (~470 lines) is mostly hook destructuring + page routing; DashboardPage ~240 lines (long prop lists). Could be trimmed with a React context.
- [x] client: App.css split into `client/src/styles/*.css` (imported in App.jsx in original cascade order).
- [x] server: datasetController split into `controllers/dataset/*`, `services/datasetService.js`, `utils/*`, `middleware/uploadMiddleware.js`.
- [x] server: cleaningController split into `controllers/cleaning/*` + `services/cleaning/*` (applyCleaning decomposed into validation, replacements, outlier detection, row removal, treatments).
- [x] server: profilingService split into `services/profiling/*` (facade kept at `services/profilingService.js`).
- [ ] Verify `npx vite build` and server start after each step.

## Pending (remaining)
- [ ] `server/src/services/profiling/assessment.js` (~270 lines): split per quality dimension (completeness, validity, uniqueness, consistency, ML readiness).
- [ ] Largest remaining client files ~200 lines: `SchemaTypeValidation.jsx`, `SchemaAddForm.jsx`; `DashboardPage.jsx` (~240, long prop lists) — consider a React context to avoid prop drilling.
- [ ] Manual end-to-end test (upload CSV, schema validation, invalid/outlier treatment, apply cleaning, export) with MongoDB running.
- [ ] Remove unused imports in extracted files (run oxlint) and check `datasetController` split files for dead code.

## Notes
- Commit and push after each step so progress survives session resets.
- Push with: `git -c push.negotiate=true push origin refactor/modular-ui-fixes`.
