const { isValidForType } = require("../../utils/cleaningStrategies");
const { isMissing } = require("../profilingService");

/** Row numbers include the CSV header, so the first data row is 2. */
const getExcludedRows = (strategy) => new Set((strategy.excludedRows || []).map(Number));

const dropping = (strategies) =>
  Object.entries(strategies).filter(([, strategy]) => strategy.method === "drop_rows");

/** Collects indexes of records removed by any "drop_rows" treatment. */
const collectRowsToRemove = ({ columnStrategies, invalidStrategies, outlierStrategies }, records, outlierRows) => {
  const toRemove = new Set();
  const markWhere = (strategy, test) =>
    records.forEach((record, index) => {
      if (!getExcludedRows(strategy).has(index + 2) && test(record)) toRemove.add(index);
    });

  for (const [column, strategy] of dropping(columnStrategies)) {
    markWhere(strategy, (record) => isMissing(record[column]));
  }
  for (const [column, strategy] of dropping(invalidStrategies)) {
    markWhere(strategy, (record) => !isMissing(record[column]) && !isValidForType(record[column], strategy.expectedType));
  }
  for (const [column, strategy] of dropping(outlierStrategies)) {
    const excluded = getExcludedRows(strategy);
    outlierRows[column].forEach((index) => {
      if (!excluded.has(index + 2)) toRemove.add(index);
    });
  }
  return toRemove;
};

module.exports = { collectRowsToRemove, getExcludedRows };
