export default function useDashboardMetrics({ datasets, selectedDataset }) {
  const totalRows = datasets.reduce((sum, item) => sum + (item.rowCount || 0), 0);

  const totalIssues = datasets.reduce(
    (sum, item) =>
      sum +
      (item.issueSummary?.missingValues || 0) +
      (item.issueSummary?.duplicateRows || 0) +
      (item.issueSummary?.invalidValues || 0),
    0,
  );

  const averageScore = datasets.length
    ? (datasets.reduce((sum, item) => sum + (item.qualityScore || 0), 0) / datasets.length).toFixed(
        1,
      )
    : "0.0";

  const highQualityCount = datasets.filter((dataset) => dataset.qualityScore >= 95).length;

  const savedMetrics = selectedDataset?.qualityMetrics || {};

  const datasetMetrics = {
    completeness: typeof savedMetrics.completeness === "number" ? savedMetrics.completeness : null,

    uniqueness: typeof savedMetrics.uniqueness === "number" ? savedMetrics.uniqueness : null,

    schemaValidity:
      typeof savedMetrics.schemaCompliance === "number" ? savedMetrics.schemaCompliance : null,
  };

  const assessedDimensions = [
    datasetMetrics.completeness,
    datasetMetrics.uniqueness,
    datasetMetrics.schemaValidity,
  ].filter((value) => typeof value === "number" && Number.isFinite(value));

  const consistentDatasetScore = assessedDimensions.length
    ? assessedDimensions.reduce((sum, value) => sum + value, 0) / assessedDimensions.length
    : (selectedDataset?.qualityScore ?? null);

  function getStatus(score) {
    if (score >= 95) return "Excellent";
    if (score >= 85) return "Good";
    return "Needs review";
  }

  return {
    averageScore,
    consistentDatasetScore,
    datasetMetrics,
    getStatus,
    highQualityCount,
    totalIssues,
    totalRows,
  };
}
