const { profileDataset, isMissing, classifyValue } = require("../profilingService");
const { toBound } = require("./strategyValidation");

/**
 * Returns { column: Set(recordIndex) } for each outlier strategy, using custom
 * lower/upper constraints when given, otherwise the profiler's IQR detection.
 */
const detectOutlierRows = (records, columns, outlierStrategies) => {
  const profile = profileDataset(records, columns);
  const rowsByColumn = {};

  for (const [column, strategy] of Object.entries(outlierStrategies)) {
    const detected = profile.columns.find((item) => item.column === column)?.outlierDetection?.outliers || [];
    const detectedRows = new Set(detected.map((item) => item.row));
    const lower = toBound(strategy.lowerBound);
    const upper = toBound(strategy.upperBound);
    const custom = lower !== null || upper !== null;
    const indexes = new Set();

    records.forEach((record, index) => {
      const raw = record[column];
      if (isMissing(raw) || classifyValue(raw) !== "numeric") return;
      const value = Number(raw);
      const flagged = custom
        ? (lower !== null && value < lower) || (upper !== null && value > upper)
        : detectedRows.has(index + 2);
      if (flagged) indexes.add(index);
    });
    rowsByColumn[column] = indexes;
  }
  return rowsByColumn;
};

module.exports = { detectOutlierRows };
