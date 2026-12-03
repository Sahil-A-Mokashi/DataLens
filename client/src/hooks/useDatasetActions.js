export default function useDatasetActions({
  apiRequest,
  datasetPage,
  finishActivityTask,
  loadDatasets,
  selectedDataset,
  setCleaningPreview,
  setDateFilterField,
  setDateFrom,
  setDateTo,
  setDeletingDataset,
  setError,
  setMessage,
  setMissingCellsPage,
  setSchemaResults,
  setSchemaSelections,
  setSearchTerm,
  setSelectedDataset,
  setSelectedVersion,
  setUploading,
  setVersions,
  startActivityTask,
  updateActivityTask,
}) {
  async function handleFileUpload(event) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    setError("");
    setMessage("");

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Please select a CSV file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setUploading(true);
    const taskId = startActivityTask(`Uploading ${file.name}`);

    try {
      const response = await apiRequest("/api/datasets/upload", {
        method: "POST",
        body: formData,
      });

      updateActivityTask(taskId, 72, "Analysing uploaded dataset");
      const data = await response.json();

      setMessage(data.message || "Dataset uploaded successfully.");

      setDateFilterField("uploaded");
      setDateFrom("");
      setDateTo("");
      setSearchTerm("");

      await loadDatasets(1);
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function refreshSelectedDataset() {
    if (!selectedDataset) return;

    const datasetId = selectedDataset._id;

    const [datasetResponse, previewResponse, versionsResponse] = await Promise.all([
      apiRequest(`/api/datasets/${datasetId}`),
      apiRequest(`/api/datasets/${datasetId}/cleaning-preview`),
      apiRequest(`/api/datasets/${datasetId}/versions`),
    ]);

    const datasetData = await datasetResponse.json();
    const previewData = await previewResponse.json();
    const versionsData = await versionsResponse.json();

    const refreshedDataset = datasetData.dataset;

    setSelectedDataset(refreshedDataset);
    setCleaningPreview(previewData.preview);
    setMissingCellsPage(1);

    const sorted = [...(versionsData.versions || [])].sort(
      (a, b) => b.versionNumber - a.versionNumber,
    );

    setVersions(sorted);
    setSelectedVersion(sorted[0] || null);

    setSchemaResults({});
    setSchemaSelections({});

    await loadDatasets(datasetPage);
  }

  async function deleteSelectedDataset(dataset = selectedDataset) {
    if (!dataset) return;

    const confirmed = window.confirm(
      `Delete "${dataset.name}" and all its version history? This cannot be undone.`,
    );

    if (!confirmed) return;

    setDeletingDataset(true);
    setError("");

    try {
      await apiRequest(`/api/datasets/${dataset._id}`, { method: "DELETE" });

      if (selectedDataset?._id === dataset._id) {
        setSelectedDataset(null);
        setCleaningPreview(null);
        setVersions([]);
        setSelectedVersion(null);
      }

      setMessage(`"${dataset.name}" and its version history were deleted.`);

      await loadDatasets(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingDataset(false);
    }
  }

  async function exportDataset(dataset, version) {
    const taskId = startActivityTask(
      `Preparing ${version ? `version ${version}` : "current dataset"} download`,
    );
    try {
      setError("");

      const query = version ? `?version=${version}` : "";

      const response = await apiRequest(`/api/datasets/${dataset._id}/export${query}`);

      updateActivityTask(taskId, 78, "Preparing CSV file");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;

      link.download = version
        ? `${dataset.name}-version-${version}.csv`
        : `${dataset.name}-current.csv`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      setMessage("CSV download started.");
      finishActivityTask(taskId, true);
    } catch (err) {
      finishActivityTask(taskId, false, err.message);
      setError(err.message);
    }
  }

  return { deleteSelectedDataset, exportDataset, handleFileUpload, refreshSelectedDataset };
}
