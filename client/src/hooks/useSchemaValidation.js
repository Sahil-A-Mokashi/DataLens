import { EXPECTED_TYPES } from "../constants";

export default function useSchemaValidation({
  apiRequest,
  schemaSelections,
  selectedDataset,
  setError,
  setSchemaLoading,
  setSchemaResults,
  setSchemaSelections,
}) {
  const datasetColumns = selectedDataset?.columns || [];

  const getRecordForRow = (rowNumber) => selectedDataset?.records?.[Number(rowNumber) - 2] || {};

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
