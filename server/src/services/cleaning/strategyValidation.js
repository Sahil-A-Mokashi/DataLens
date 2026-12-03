const { validateStrategyColumns } = require("../../utils/cleaningStrategies");
const { ALLOWED_METHODS, EXPECTED_TYPES } = require("./constants");

const isBlank = (value) => value === undefined || value === null || value === "";

/** Parses an optional numeric bound; returns null when blank. */
const toBound = (value) => (isBlank(value) ? null : Number(value));

const validateOutlierBounds = (column, strategy) => {
  for (const key of ["lowerBound", "upperBound"]) {
    if (!isBlank(strategy[key]) && !Number.isFinite(Number(strategy[key]))) {
      throw new Error(`Invalid ${key} for outlier column "${column}"`);
    }
  }
  const { lowerBound, upperBound } = strategy;
  if (!isBlank(lowerBound) && !isBlank(upperBound) && Number(lowerBound) > Number(upperBound)) {
    throw new Error(`Lower constraint cannot exceed upper constraint for "${column}"`);
  }
};

/** Throws an Error with a user-facing message when any strategy is invalid. */
const validateAllStrategies = ({ columnStrategies, invalidStrategies, outlierStrategies }, columns) => {
  [columnStrategies, invalidStrategies, outlierStrategies].forEach((strategies) =>
    validateStrategyColumns(strategies, columns, ALLOWED_METHODS)
  );

  for (const [column, strategy] of Object.entries(invalidStrategies)) {
    if (!EXPECTED_TYPES.includes(strategy.expectedType)) {
      throw new Error(`Provide a valid expectedType for invalid values in "${column}"`);
    }
  }
  Object.entries(outlierStrategies).forEach(([column, strategy]) =>
    validateOutlierBounds(column, strategy)
  );
};

module.exports = { validateAllStrategies, toBound };
