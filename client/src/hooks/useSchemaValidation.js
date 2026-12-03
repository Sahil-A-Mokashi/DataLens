import { EXPECTED_TYPES } from "../constants";

export default function useSchemaValidation({
  apiRequest,
  schemaSelections,
  selectedDataset,
  setCleaningPreview,
  setError,
  setInvalidStrategies,
  setSchemaLoading,
  setSchemaResults,
  setSchemaSelections,
}) {
  const datasetColumns = selectedDataset?.columns || [];

  const getRecordForRow = (rowNumber) => selectedDataset?.records?.[Number(rowNumber) - 2] || {};

  /** Mirrors a manual validation into the Invalid Value Treatment list. */
  function syncInvalidTreatment(column, expectedType, validation) {
    const mismatches = validation?.mismatches || [];
    setCleaningPreview((preview) => {
      if (!preview) return preview;
      const others = (preview.schemaColumns || []).filter((item) => item.column !== column);
      if (!mismatches.length) return { ...preview, schemaColumns: others };
      const entry = { column, inferredType: expectedType, mismatchCount: validation.mismatchCount ?? mismatches.length, mismatches };
      return { ...preview, schemaColumns: [...others, entry].sort((a, b) => datasetColumns.indexOf(a.column) - datasetColumns.indexOf(b.column)) };
    });
    setInvalidStrategies((previous) => ({
      ...previous,
      [column]: { method: "keep", value: "", ...previous[column], expectedType },
    }));
  }

  async function validateSchema(column) {
    if (!selectedDataset) return;

    const profile = selectedDataset.profile?.find((item) => item.column === column);

    const expectedType =
      schemaSelections[column] ||
      (EXPECTED_TYPES.includes(profile?.inferredType) ? profile.inferredType : "");

    if (!expectedType) {
      setError("Please select an expected data type first.");
      return;
    }

    setSchemaSelections((previous) => ({
      ...previous,
      [column]: expectedType,
    }));

    setSchemaLoading((previous) => ({
      ...previous,
      [column]: true,
    }));

    setError("");

    try {
      const response = await apiRequest(`/api/datasets/${selectedDataset._id}/validate-schema`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          column,
          expectedType,
        }),
      });

      const data = await response.json();

      setSchemaResults((previous) => ({
        ...previous,
        [column]: data.validation,
      }));
      syncInvalidTreatment(column, expectedType, data.validation);
    } catch (err) {
      setError(err.message);
    } finally {
      setSchemaLoading((previous) => ({
        ...previous,
        [column]: false,
      }));
    }
  }

  return { datasetColumns, getRecordForRow, validateSchema };
}
