const median = (values) => {
  if (!values.length) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
};

const getMode = (values) => {
  if (!values.length) return null;

  const frequencies = new Map();

  values.forEach((value) => {
    frequencies.set(value, (frequencies.get(value) || 0) + 1);
  });

  let mode = null;
  let highestFrequency = 0;

  for (const [value, frequency] of frequencies.entries()) {
    if (frequency > highestFrequency) {
      mode = value;
      highestFrequency = frequency;
    }
  }

  return {
    value: mode,
    frequency: highestFrequency
  };
};

const percentile = (values, percentileValue) => {
  if (!values.length) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const position = (sorted.length - 1) * percentileValue;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);

  if (lower === upper) return sorted[lower];

  return (
    sorted[lower] +
    (sorted[upper] - sorted[lower]) * (position - lower)
  );
};

const calculateNumericStats = (values) => {
  if (!values.length) return null;

  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((total, value) => total + value, 0);
  const mean = sum / values.length;

  const variance =
    values.reduce(
      (total, value) => total + (value - mean) ** 2,
      0
    ) / values.length;

  const q1 = percentile(sorted, 0.25);
  const q3 = percentile(sorted, 0.75);
  const iqr = q3 - q1;

  const lowerBound = q1 - 1.5 * iqr;
  const upperBound = q3 + 1.5 * iqr;

  const outliers = values
    .map((value, index) => ({
      row: index + 2,
      value
    }))
    .filter(
      (item) =>
        item.value < lowerBound ||
        item.value > upperBound
    );

  return {
    mean: Number(mean.toFixed(4)),
    median: Number(median(sorted).toFixed(4)),
    min: sorted[0],
    max: sorted[sorted.length - 1],
    standardDeviation: Number(Math.sqrt(variance).toFixed(4)),
    q1: Number(q1.toFixed(4)),
    q3: Number(q3.toFixed(4)),
    iqr: Number(iqr.toFixed(4)),
    lowerBound: Number(lowerBound.toFixed(4)),
    upperBound: Number(upperBound.toFixed(4)),
    outlierCount: outliers.length,
    outlierPercentage: Number(
      ((outliers.length / values.length) * 100).toFixed(2)
    ),
    outliers
  };
};

module.exports = { median, getMode, percentile, calculateNumericStats };
