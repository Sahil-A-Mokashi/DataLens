const { isValidForType } = require("../../utils/cleaningStrategies");
const { isMissing } = require("../profilingService");
const { getExcludedRows } = require("./rowRemoval");
const { REPLACEMENT_METHODS } = require("./constants");

const replaces = (strategy) => REPLACEMENT_METHODS.includes(strategy.method);

/** Fills missing and invalid values in-place on indexedRecords; returns counters. */
const applyValueTreatments = (indexedRecords, { columnStrategies, invalidStrategies }, replacements) => {
  const counts = { missingValuesFilled: 0, invalidValuesReplaced: 0 };

  indexedRecords.forEach(({ record, originalIndex }) => {
    const rowNumber = originalIndex + 2;
    for (const [column, strategy] of Object.entries(columnStrategies)) {
      if (!replaces(strategy) || getExcludedRows(strategy).has(rowNumber)) continue;
      if (isMissing(record[column])) {
        record[column] = replacements.missing[column];
        counts.missingValuesFilled++;
      }
    }
    for (const [column, strategy] of Object.entries(invalidStrategies)) {
      if (!replaces(strategy) || getExcludedRows(strategy).has(rowNumber)) continue;
      if (!isMissing(record[column]) && !isValidForType(record[column], strategy.expectedType)) {
        record[column] = replacements.invalid[column];
        counts.invalidValuesReplaced++;
      }
    }
  });
  return counts;
};

/** Replaces flagged outliers per column; returns the number replaced. */
const applyOutlierTreatments = (indexedRecords, outlierStrategies, outlierRows, replacements) => {
  let outliersReplaced = 0;
  for (const [column, strategy] of Object.entries(outlierStrategies)) {
    if (!replaces(strategy)) continue;
    const excluded = getExcludedRows(strategy);
    indexedRecords.forEach(({ record, originalIndex }) => {
      if (outlierRows[column].has(originalIndex) && !excluded.has(originalIndex + 2)) {
        record[column] = replacements.outlier[column];
        outliersReplaced++;
      }
    });
  }
  return outliersReplaced;
};

/** Drops exact duplicate rows (by column values); returns records and count. */
const removeDuplicateRows = (records, columns) => {
  const seen = new Set();
  let removed = 0;
  const unique = records.filter((record) => {
    const key = JSON.stringify(columns.map((column) => record[column] ?? null));
    if (seen.has(key)) {
      removed++;
      return false;
    }
    seen.add(key);
    return true;
  });
  return { records: unique, duplicateRowsRemoved: removed };
};

module.exports = { applyValueTreatments, applyOutlierTreatments, removeDuplicateRows };
