const { isMissing, classifyValue } = require("./valueTypes");

const validateColumnSchema = (values, expectedType) => {
  const allowedTypes = [
    "numeric",
    "categorical",
    "boolean",
    "date"
  ];

  if (!allowedTypes.includes(expectedType)) {
    return {
      expectedType,
      validCount: 0,
      mismatchCount: 0,
      mismatchPercentage: 0,
      mismatches: [],
      status: "unsupported_type"
    };
  }

  const nonMissing = values.filter((value) => !isMissing(value));

  if (!nonMissing.length) {
    return {
      expectedType,
      validCount: 0,
      mismatchCount: 0,
      mismatchPercentage: 0,
      mismatches: [],
      status: "empty"
    };
  }

  const mismatches = [];
  let validCount = 0;

  values.forEach((value, index) => {
    if (isMissing(value)) return;

    const actualType = classifyValue(value);
    const isValid = actualType === expectedType;

    if (isValid) {
      validCount++;
    } else {
      mismatches.push({
        row: index + 2,
        value: String(value),
        detectedType: actualType,
        expectedType
      });
    }
  });

  const mismatchCount = mismatches.length;

  return {
    expectedType,
    validCount,
    mismatchCount,
    mismatchPercentage: Number(
      ((mismatchCount / nonMissing.length) * 100).toFixed(2)
    ),
    mismatches,
    status: mismatchCount > 0 ? "mismatch" : "valid"
  };
};

module.exports = { validateColumnSchema };
