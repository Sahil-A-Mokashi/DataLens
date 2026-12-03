# Refactor progress (branch: refactor/modular-ui-fixes, based on LocalVsCode)

Read this first when resuming work. Update it with every commit.

## Done
- [x] Branch created from `LocalVsCode`.
- [x] UI fix: invalid-value and outlier row tables now share `client/src/components/issues/IssueRowsTable.jsx`
      (sticky Exclude/Row columns, highlighted problem cells, direction column for outliers, dark mode)
      with styles in `client/src/styles/issue-tables.css`.

## Pending (in order)
- [ ] client: move constants (`API_URL`, `PAGE_SIZE`, ...) to `client/src/constants/index.js`; `MetricCard` to `components/common/`.
- [ ] client: split the ~4000-line `App.jsx` JSX into components under `client/src/components/{layout,dashboard,dataset,cleaning,pages}`.
- [ ] client: extract App state/logic into hooks under `client/src/hooks/` (auth, datasets, cleaning, schema columns, open data, activity tasks, api).
- [ ] client: split `App.css` (1500+ lines) into `client/src/styles/*.css`.
- [ ] server: split `controllers/datasetController.js` (~1480 lines) and `controllers/cleaningController.js` (~1160 lines) into services/utils; split `services/profilingService.js` (~790 lines).
- [ ] Verify `npx vite build` and server start after each step.

## Notes
- Commit and push after each step so progress survives session resets.
- Push with: `git -c push.negotiate=true push origin refactor/modular-ui-fixes`.
