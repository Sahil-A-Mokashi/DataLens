# Refactor progress (branch: refactor/modular-ui-fixes, based on LocalVsCode)

Read this first when resuming work. Update it with every commit.

## Done
- [x] Branch created from `LocalVsCode`.
- [x] UI fix: invalid-value and outlier row tables now share `client/src/components/issues/IssueRowsTable.jsx`
      (sticky Exclude/Row columns, highlighted problem cells, direction column for outliers, dark mode)
      with styles in `client/src/styles/issue-tables.css`.

## Pending (in order)
- [x] client: constants + MetricCard extracted.
- [x] client: JSX split into components under `client/src/components/{layout,dashboard,dataset,cleaning,pages}` (App.jsx ~1700 lines of state/logic remain).
- [x] client: App state/logic extracted into `client/src/hooks/` (18 hooks).
- [x] client: AuthPage, DashboardPage, DatasetReview, CleaningSections, ActivityTray extracted. App.jsx (~470 lines) is mostly hook destructuring + page routing; DashboardPage ~240 lines (long prop lists). Could be trimmed with a React context.
- [x] client: App.css split into `client/src/styles/*.css` (imported in App.jsx in original cascade order).
- [x] server: datasetController split into `controllers/dataset/*`, `services/datasetService.js`, `utils/*`, `middleware/uploadMiddleware.js`.
- [x] server: cleaningController split into `controllers/cleaning/*` + `services/cleaning/*` (applyCleaning decomposed into validation, replacements, outlier detection, row removal, treatments).
- [ ] server: split `services/profilingService.js` (~790 lines) and models if large; run end-to-end test with MongoDB.
- [ ] Verify `npx vite build` and server start after each step.

## Notes
- Commit and push after each step so progress survives session resets.
- Push with: `git -c push.negotiate=true push origin refactor/modular-ui-fixes`.
