import { useState } from "react";

export default function useDatasetState() {
  const [datasets, setDatasets] = useState([]);

  const [selectedDataset, setSelectedDataset] = useState(null);

  const [cleaningPreview, setCleaningPreview] = useState(null);

  const [datasetPage, setDatasetPage] = useState(1);

  const [datasetTotalPages, setDatasetTotalPages] = useState(1);

  const [datasetTotal, setDatasetTotal] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");

  const [dateFilterField, setDateFilterField] = useState("uploaded");

  const [dateFrom, setDateFrom] = useState("");

  const [dateTo, setDateTo] = useState("");

  const [datasetSortOrder, setDatasetSortOrder] = useState("recent");

  const [loading, setLoading] = useState(false);

  const [uploading, setUploading] = useState(false);

  const [deletingDataset, setDeletingDataset] = useState(false);

  const [versions, setVersions] = useState([]);

  const [selectedVersion, setSelectedVersion] = useState(null);

  return {
    cleaningPreview,
    datasetPage,
    datasetSortOrder,
    datasetTotal,
    datasetTotalPages,
    datasets,
    dateFilterField,
    dateFrom,
    dateTo,
    deletingDataset,
    loading,
    searchTerm,
    selectedDataset,
    selectedVersion,
    setCleaningPreview,
    setDatasetPage,
    setDatasetSortOrder,
    setDatasetTotal,
    setDatasetTotalPages,
    setDatasets,
    setDateFilterField,
    setDateFrom,
    setDateTo,
    setDeletingDataset,
    setLoading,
    setSearchTerm,
    setSelectedDataset,
    setSelectedVersion,
    setUploading,
    setVersions,
    uploading,
    versions,
  };
}
