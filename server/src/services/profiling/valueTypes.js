const isMissing = (value) =>
  value === null ||
  value === undefined ||
  (typeof value === "string" && value.trim() === "");

const classifyValue = (value) => {
  if (isMissing(value)) return "empty";

  const text = String(value).trim();
  const lower = text.toLowerCase();

  if (["true", "false", "yes", "no"].includes(lower)) {
    return "boolean";
  }

  if (
    typeof value === "number" ||
    /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(text)
  ) {
    return "numeric";
  }

  const datePatterns = [
    /^\d{4}-\d{2}-\d{2}$/,
    /^\d{4}-\d{2}-\d{2}[T\s].+/,
    /^\d{1,2}\/\d{1,2}\/\d{4}$/,
    /^\d{1,2}-\d{1,2}-\d{4}$/
  ];

  if (
    datePatterns.some((pattern) => pattern.test(text)) &&
    !Number.isNaN(Date.parse(text))
  ) {
    return "date";
  }

  return "categorical";
};

const detectType = (values) => {
  const nonMissing = values.filter((value) => !isMissing(value));

  if (!nonMissing.length) return "empty";

  const counts = {
    numeric: 0,
    boolean: 0,
    date: 0,
    categorical: 0
  };

  nonMissing.forEach((value) => {
    const type = classifyValue(value);
    if (counts[type] !== undefined) counts[type]++;
  });

  const ranked = Object.entries(counts).sort(
    (a, b) => b[1] - a[1]
  );

  const [dominantType, dominantCount] = ranked[0];

  return dominantCount / nonMissing.length >= 0.8
    ? dominantType
    : "mixed";
};

module.exports = { isMissing, classifyValue, detectType };
