const { classifyValue, isMissing } = require("../services/profilingService");
const { round } = require("./math");

const validateColumnName = (name) => {
  if (typeof name !== "string") return false;

  const trimmed = name.trim();

  return (
    trimmed.length > 0 &&
    trimmed.length <= 150 &&
    !trimmed.startsWith("__")
  );
};

const validateValuesAgainstType = (
  values,
  expectedType
) => {
  const mismatches = [];

  let validCount = 0;
  let missingCount = 0;

  values.forEach((value, index) => {
    if (isMissing(value)) {
      missingCount++;
      return;
    }

    const detectedType = classifyValue(value);
    const valid = detectedType === expectedType;

    if (valid) {
      validCount++;
    } else {
      mismatches.push({
        row: index + 2,
        value,
        detectedType
      });
    }
  });

  const checkedCount =
    validCount + mismatches.length;

  const mismatchCount = mismatches.length;

  return {
    expectedType,
    totalCount: values.length,
    checkedCount,
    missingCount,
    validCount,
    mismatchCount,

    mismatchPercentage: checkedCount
      ? round((mismatchCount / checkedCount) * 100)
      : 0,

    status:
      checkedCount === 0
        ? "empty"
        : mismatchCount === 0
          ? "valid"
          : "mismatch",

    mismatches
  };
};

module.exports = { validateColumnName, validateValuesAgainstType };
