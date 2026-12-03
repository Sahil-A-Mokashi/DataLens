const { calculateReplacement, isValidForType } = require("../../utils/cleaningStrategies");
const { isMissing, classifyValue } = require("../profilingService");
const { REPLACEMENT_METHODS } = require("./constants");

// Predicates choosing which original values feed each replacement statistic.
const valueFilters = {
  missing: () => true,
  invalid: (value, strategy) => !isMissing(value) && isValidForType(value, strategy.expectedType),
  outlier: (value) => !isMissing(value) && classifyValue(value) === "numeric"
};

const buildReplacements = (kind, strategies, records) => {
  const result = {};
  for (const [column, strategy] of Object.entries(strategies)) {
    if (!REPLACEMENT_METHODS.includes(strategy.method)) continue;
    const values = records
      .map((record) => record[column])
      .filter((value) => kind === "missing" || valueFilters[kind](value, strategy));
    result[column] = calculateReplacement(values, strategy.method, strategy.value);
  }
  return result;
};

/** Computes replacement values for every treatment before records are modified. */
const computeReplacements = ({ columnStrategies, invalidStrategies, outlierStrategies }, records) => ({
  missing: buildReplacements("missing", columnStrategies, records),
  invalid: buildReplacements("invalid", invalidStrategies, records),
  outlier: buildReplacements("outlier", outlierStrategies, records)
});

module.exports = { computeReplacements };
