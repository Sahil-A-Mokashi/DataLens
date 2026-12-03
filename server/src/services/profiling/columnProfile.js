const { isMissing, classifyValue, detectType } = require("./valueTypes");
const { getMode, calculateNumericStats } = require("./statistics");
const { detectOutliers } = require("./outliers");
const { validateColumnSchema } = require("./schemaValidation");

const profileColumn = (records, column) => {
  const values = records.map((record) => record[column]);

  const nonMissing = values.filter(
    (value) => !isMissing(value)
  );

  const distinctValues = new Set(
    nonMissing.map((value) => String(value).trim())
  );

  const missingCount = values.length - nonMissing.length;
  const uniqueCount = distinctValues.size;
  const inferredType = detectType(values);

  // Mixed columns need manual schema selection.
  // Do not incorrectly mark every value as invalid.
  const schemaValidation =
    inferredType === "mixed" || inferredType === "empty"
      ? {
          expectedType: inferredType,
          validCount: 0,
          mismatchCount: 0,
          mismatchPercentage: 0,
          mismatches: [],
          status: "review_required"
        }
      : validateColumnSchema(values, inferredType);

  // Detect outliers among numeric values even if a column
  // contains a small number of non-numeric entries.
  const numericValues = nonMissing
    .filter((value) => classifyValue(value) === "numeric")
    .map(Number)
    .filter(Number.isFinite);

  const frequencies = new Map();

  nonMissing.forEach((value) => {
    const key = String(value).trim();

    frequencies.set(
      key,
      (frequencies.get(key) || 0) + 1
    );
  });

  const mode = getMode(
    nonMissing.map((value) => String(value).trim())
  );

  const isConstant =
    nonMissing.length > 0 && uniqueCount === 1;

  const isHighCardinality =
    nonMissing.length > 0 &&
    uniqueCount / nonMissing.length >= 0.9;

  const whitespaceCount = values.filter(
    (value) =>
      typeof value === "string" &&
      value !== value.trim()
  ).length;

  const duplicateValueCount = nonMissing.length - uniqueCount;

  const numericStats = calculateNumericStats(numericValues);
  const outlierDetection = detectOutliers(values);

  const profile = {
    column,
    inferredType,
    totalCount: values.length,
    nonMissingCount: nonMissing.length,
    missingCount,

    missingPercentage: values.length
      ? Number(
          ((missingCount / values.length) * 100).toFixed(2)
        )
      : 0,

    uniqueCount,
    duplicateValueCount,

    distinctPercentage: nonMissing.length
      ? Number(
          ((uniqueCount / nonMissing.length) * 100).toFixed(2)
        )
      : 0,

    mode,
    isConstant,
    isHighCardinality,
    whitespaceCount,
    numericStats,
    outlierDetection,

    categoryFrequencies:
      inferredType === "categorical"
        ? Array.from(frequencies.entries())
            .map(([value, count]) => ({ value, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 20)
        : [],

    schemaValidation,
    warnings: []
  };

  if (missingCount > 0) {
    profile.warnings.push({
      type: "missing_values",
      severity:
        missingCount / Math.max(values.length, 1) > 0.2
          ? "high"
          : "medium",
      message: `${missingCount} missing values detected`
    });
  }

  if (schemaValidation.mismatchCount > 0) {
    profile.warnings.push({
      type: "schema_mismatch",
      severity: "high",
      message:
        `${schemaValidation.mismatchCount} values do not match the inferred ${inferredType} type`
    });
  }

  if (inferredType === "mixed") {
    profile.warnings.push({
      type: "mixed_data_types",
      severity: "high",
      message:
        "No single data type dominates this column. Manual schema selection is recommended."
    });
  }

  if (isConstant) {
    profile.warnings.push({
      type: "constant_column",
      severity: "high",
      message: "This column contains only one distinct value"
    });
  }

  if (isHighCardinality) {
    profile.warnings.push({
      type: "high_cardinality",
      severity: "medium",
      message:
        "This column has a high proportion of distinct values"
    });
  }

  if (whitespaceCount > 0) {
    profile.warnings.push({
      type: "whitespace",
      severity: "low",
      message:
        `${whitespaceCount} values contain leading or trailing whitespace`
    });
  }

  if (outlierDetection.outlierCount > 0) {
    profile.warnings.push({
      type: "outliers",
      severity: "medium",
      message:
        `${outlierDetection.outlierCount} possible outliers detected using the IQR method`
    });
  }

  return profile;
};

module.exports = { profileColumn };
