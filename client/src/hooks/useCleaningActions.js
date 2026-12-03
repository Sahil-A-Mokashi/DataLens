export default function useCleaningActions({
  apiRequest,
  columnStrategies,
  finishActivityTask,
  invalidExcludedRows,
  invalidStrategies,
  outlierExcludedRows,
  outlierStrategies,
  refreshSelectedDataset,
  selectedDataset,
  setCleaning,
  setError,
  setMessage,
  startActivityTask,
  updateActivityTask,
}) {
  async function applyCleaning() {
    if (!selectedDataset) return;

    setCleaning(true);
    setError("");
    setMessage("");
    const taskId = startActivityTask(`Cleaning ${selectedDataset.name}`);

    try {
      const response = await apiRequest(`/api/datasets/${selectedDataset._id}/clean`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          columnStrategies,

          invalidStrategies: Object.fromEntries(
            Object.entries(invalidStrategies).map(([column, strategy]) => [
              column,
              {
                ...strategy,
                excludedRows: invalidExcludedRows[column] || [],
              },
            ]),
          ),

          outlierStrategies: Object.fromEntries(
            Object.entries(outlierStrategies).map(([column, strategy]) => [
              column,
              {
                ...strategy,
                excludedRows: outlierExcludedRows[column] || [],
              },
            ]),
          ),

          removeDuplicates: true,
        }),
      });

      updateActivityTask(taskId, 70, "Refreshing quality profile and version history");
      const data = await response.json();

      setMessage(`Cleaning complete. Version ${data.version.versionNumber} created.`);

      await refreshSelectedDataset();
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    } finally {
      setCleaning(false);
    }
  }

  async function runColumnOperation(path, body, successMessage) {
    if (!selectedDataset) return;

    setError("");
    setMessage("");
    const taskId = startActivityTask(successMessage.replace(/\.$/, ""));

    try {
      const response = await apiRequest(`/api/datasets/${selectedDataset._id}/columns/${path}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      setMessage(`${successMessage} New version ${data.versionNumber} created.`);

      updateActivityTask(taskId, 75, "Refreshing dataset and version history");
      await refreshSelectedDataset();
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    }
  }

  return { applyCleaning, runColumnOperation };
}
