import { useEffect, useMemo } from "react";
import { DATASET_PAGE_SIZE } from "../constants";

export default function useDatasetList({
  apiRequest,
  cleaningPanelRef,
  datasetPage,
  datasetSortOrder,
  datasetTotalPages,
  datasets,
  dateFilterField,
  dateFrom,
  dateTo,
  searchTerm,
  selectedDataset,
  setDatasetPage,
  setDatasetTotal,
  setDatasetTotalPages,
  setDatasets,
  setError,
  setLoading,
  token,
}) {
  async function loadDatasets(page = datasetPage) {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(DATASET_PAGE_SIZE),
        dateField: dateFilterField,
        sortOrder: datasetSortOrder,
      });

      if (dateFrom) params.set("dateFrom", dateFrom);
      if (dateTo) params.set("dateTo", dateTo);

      const response = await apiRequest(`/api/datasets?${params.toString()}`);

      const data = await response.json();

      setDatasets(data.datasets || []);

      setDatasetPage(data.pagination?.page || page);
      setDatasetTotalPages(data.pagination?.totalPages || 1);
      setDatasetTotal(data.pagination?.total || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadDatasets(1);
    }
  }, [token, dateFilterField, dateFrom, dateTo, datasetSortOrder]);

  useEffect(() => {
    if (selectedDataset && cleaningPanelRef.current) {
      cleaningPanelRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedDataset]);

  function goToDatasetPage(page) {
    const nextPage = Math.max(1, Math.min(datasetTotalPages, Number(page) || 1));

    setDatasetPage(nextPage);
    loadDatasets(nextPage);
  }

  const filteredDatasets = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return datasets;

    return datasets.filter((dataset) => (dataset.name || "").toLowerCase().includes(search));
  }, [datasets, searchTerm]);

  return { filteredDatasets, goToDatasetPage, loadDatasets };
}
