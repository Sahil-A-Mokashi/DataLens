import { EXPECTED_TYPES } from "../constants";

export default function useCleaningPreview({
  apiRequest,
  setCleaningPreview,
  setColumnStrategies,
  setError,
  setInvalidExcludedRows,
  setInvalidSectionOpen,
  setInvalidStrategies,
  setIssuePages,
  setIssueViewAllRows,
  setMessage,
  setMissingSectionOpen,
  setOutlierExcludedRows,
  setOutlierSectionOpen,
  setOutlierStrategies,
  setSchemaLoading,
  setSchemaResults,
  setSchemaSelections,
  setSelectedDataset,
  setSelectedIssueColumn,
  setSelectedVersion,
  setVersions,
}) {
  async function openCleaningPreview(dataset) {
    setSelectedDataset(dataset);
    setCleaningPreview(null);
    setVersions([]);
    setSelectedVersion(null);

    setSchemaResults({});
    setSchemaSelections({});
    setSchemaLoading({});

    setInvalidExcludedRows({});
    setOutlierExcludedRows({});

    setIssuePages({
      missing: 1,
      invalid: 1,
      outlier: 1,
    });

    setIssueViewAllRows({
      missing: false,
      invalid: false,
      outlier: false,
    });

    setError("");
    setMessage("");

    try {
      const [previewResponse, versionsResponse, detailResponse] = await Promise.all([
        apiRequest(`/api/datasets/${dataset._id}/cleaning-preview`),
        apiRequest(`/api/datasets/${dataset._id}/versions`),
        apiRequest(`/api/datasets/${dataset._id}`),
      ]);

      const previewData = await previewResponse.json();
      const versionsData = await versionsResponse.json();
      const detailData = await detailResponse.json();

      const preview = previewData.preview;

      setSelectedDataset(detailData.dataset || dataset);
      setCleaningPreview(preview);

      const missingColumns = preview.missingColumns || [];
      const schemaColumns = preview.schemaColumns || [];
      const outlierColumns = preview.outlierColumns || [];

      setMissingSectionOpen(missingColumns.length > 0);
      setInvalidSectionOpen(schemaColumns.length > 0);
      setOutlierSectionOpen(outlierColumns.length > 0);

      setSelectedIssueColumn({
        missing: missingColumns[0]?.column || "",
        invalid: schemaColumns[0]?.column || "",
        outlier: outlierColumns[0]?.column || "",
      });

      const initialMissingStrategies = {};

      missingColumns.forEach((item) => {
        const available = item.availableStrategies || [];

        const suggestedMethod = available.some((option) => option.value === item.suggestedMethod)
          ? item.suggestedMethod
          : available[0]?.value || "keep";

        initialMissingStrategies[item.column] = {
          method: suggestedMethod,
          value: "",
        };
      });

      setColumnStrategies(initialMissingStrategies);

      const initialInvalidStrategies = {};

      schemaColumns.forEach((item) => {
        initialInvalidStrategies[item.column] = {
          method: "keep",
          expectedType: EXPECTED_TYPES.includes(item.inferredType) ? item.inferredType : "",
          value: "",
        };
      });

      setInvalidStrategies(initialInvalidStrategies);

      const initialOutlierStrategies = {};

      outlierColumns.forEach((item) => {
        initialOutlierStrategies[item.column] = {
          method: "keep",
          value: "",
          lowerBound: item.lowerBound ?? null,
          upperBound: item.upperBound ?? null,
        };
      });

      setOutlierStrategies(initialOutlierStrategies);

      const sortedVersions = [...(versionsData.versions || [])].sort(
        (a, b) => b.versionNumber - a.versionNumber,
      );

      setVersions(sortedVersions);
      setSelectedVersion(sortedVersions[0] || null);
    } catch (err) {
      setError(err.message);
    }
  }

  return { openCleaningPreview };
}
