const { classifyValue, isMissing, median, getMode } = require("../services/profilingService");

const calculateReplacement = (values, method, customValue) => {
  const usable = values.filter((value) => !isMissing(value));

  if (method === "custom") {
    if (
      customValue === undefined ||
      customValue === null ||
      String(customValue).trim() === ""
    ) {
      throw new Error("A custom replacement value is required");
    }
    return String(customValue).trim();
  }

  if (method === "mode") {
    if (!usable.length) throw new Error("No valid values available to calculate mode");
    return getMode(usable.map((value) => String(value).trim()))?.value;
  }

  if (method === "mean" || method === "median") {
    const numericValues = usable
      .filter((value) => classifyValue(value) === "numeric")
      .map(Number)
      .filter(Number.isFinite);

    if (!numericValues.length) {
      throw new Error(`${method} requires valid numeric values`);
    }

    return method === "mean"
      ? numericValues.reduce((sum, value) => sum + value, 0) / numericValues.length
      : median(numericValues);
  }

  throw new Error(`Unsupported replacement method: ${method}`);
};

const isValidForType = (value, expectedType) =>
  isMissing(value) || classifyValue(value) === expectedType;

const validateStrategy = (strategy, column, allowedMethods) => {
  if (
    !strategy ||
    typeof strategy !== "object" ||
    !allowedMethods.includes(strategy.method)
  ) {
    throw new Error(`Invalid strategy for column "${column}"`);
  }

  if (
    strategy.method === "custom" &&
    (strategy.value === undefined ||
      strategy.value === null ||
      String(strategy.value).trim() === "")
  ) {
    throw new Error(`Provide a custom replacement value for "${column}"`);
  }

  if (
    strategy.excludedRows !== undefined &&
    (!Array.isArray(strategy.excludedRows) ||
      strategy.excludedRows.some((row) => !Number.isInteger(Number(row)) || Number(row) < 2))
  ) {
    throw new Error(`Invalid excluded row list for "${column}"`);
  }
};

const validateStrategyColumns = (strategies, columns, allowedMethods) => {
  for (const [column, strategy] of Object.entries(strategies || {})) {
    if (!columns.includes(column)) {
      throw new Error(`Unknown column: ${column}`);
    }
    validateStrategy(strategy, column, allowedMethods);
  }
};

module.exports = { calculateReplacement, isValidForType, validateStrategy, validateStrategyColumns };
