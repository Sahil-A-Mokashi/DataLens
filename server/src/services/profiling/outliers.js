const { isMissing, classifyValue } = require("./valueTypes");
const { percentile } = require("./statistics");

const detectOutliers = (values) => {
  const numericEntries = [];

  values.forEach((value, index) => {
    if (isMissing(value)) return;

    if (classifyValue(value) !== "numeric") return;

    const numericValue = Number(value);

    if (Number.isFinite(numericValue)) {
      numericEntries.push({
        row: index + 2,
        value: numericValue
      });
    }
  });

  if (numericEntries.length < 4) {
    return {
      method: "IQR",
      eligibleCount: numericEntries.length,
      outlierCount: 0,
      outlierPercentage: 0,
      lowerBound: null,
      upperBound: null,
      q1: null,
      q3: null,
      iqr: null,
      outliers: [],
      status: "insufficient_data"
    };
  }

  const numericValues = numericEntries.map((item) => item.value);

  const q1 = percentile(numericValues, 0.25);
  const q3 = percentile(numericValues, 0.75);
  const iqr = q3 - q1;

  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;

  const outliers = numericEntries
    .filter(
      (item) =>
        item.value < lowerBound ||
        item.value > upperBound
    )
    .map((item) => ({
      row: item.row,
      value: item.value,
      direction: item.value < lowerBound ? "low" : "high"
    }));

  return {
    method: "IQR",
    eligibleCount: numericEntries.length,
    outlierCount: outliers.length,
    outlierPercentage: Number(
      ((outliers.length / numericEntries.length) * 100).toFixed(2)
    ),
    lowerBound: Number(lowerBound.toFixed(4)),
    upperBound: Number(upperBound.toFixed(4)),
    q1: Number(q1.toFixed(4)),
    q3: Number(q3.toFixed(4)),
    iqr: Number(iqr.toFixed(4)),
    outliers,
    status: "analysed"
  };
};

module.exports = { detectOutliers };
