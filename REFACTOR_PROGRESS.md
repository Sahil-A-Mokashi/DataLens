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
- [ ] client: App.jsx is still ~850 lines (verbose component prop tags) — pass grouped props / context to shrink.
- [ ] client: split `App.css` (1500+ lines) into `client/src/styles/*.css`.
- [ ] server: split `controllers/datasetController.js` (~1480 lines) and `controllers/cleaningController.js` (~1160 lines) into services/utils; split `services/profilingService.js` (~790 lines).
- [ ] Verify `npx vite build` and server start after each step.

## Notes
- Commit and push after each step so progress survives session resets.
- Push with: `git -c push.negotiate=true push origin refactor/modular-ui-fixes`.
