import { RefreshCw, Search } from "lucide-react";
import DatasetFilters from "../dashboard/DatasetFilters";
import DatasetTable from "../dashboard/DatasetTable";
import DatasetPagination from "../dashboard/DatasetPagination";
import QualityOverview from "../dashboard/QualityOverview";

export default function DashboardGrid({
  averageScore,
  datasetPage,
  datasetSortOrder,
  datasetTotal,
  datasetTotalPages,
  dateFilterField,
  dateFrom,
  dateTo,
  deleteSelectedDataset,
  deletingDataset,
  filteredDatasets,
  getStatus,
  goToDatasetPage,
  highQualityCount,
  loadDatasets,
  loading,
  openCleaningPreview,
  searchTerm,
  setDatasetSortOrder,
  setDateFilterField,
  setDateFrom,
  setDateTo,
  setSearchTerm,
  totalIssues,
  user,
}) {
  return (
    <section className="content-grid">
      <div className="panel datasets-panel" id="datasets">
        <div className="panel-heading">
          <div>
            <h2>Recent datasets</h2>
            <p>Review the quality of your uploaded data.</p>
          </div>

          <button className="text-button" onClick={() => loadDatasets(datasetPage)} disabled={loading}>
            Refresh <RefreshCw size={15} />
          </button>
        </div>

        {/* DATASET SEARCH */}

        <div className="search-box">
          <Search size={17} />

          <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search datasets..." />
        </div>

        {/* DATE FILTERS */}

        <DatasetFilters
          datasetSortOrder={datasetSortOrder}
          dateFilterField={dateFilterField}
          dateFrom={dateFrom}
          dateTo={dateTo}
          setDatasetSortOrder={setDatasetSortOrder}
          setDateFilterField={setDateFilterField}
          setDateFrom={setDateFrom}
          setDateTo={setDateTo}
        />

        {/* DATASET TABLE */}

        <DatasetTable
          deleteSelectedDataset={deleteSelectedDataset}
          deletingDataset={deletingDataset}
          filteredDatasets={filteredDatasets}
          getStatus={getStatus}
          loading={loading}
          openCleaningPreview={openCleaningPreview}
        />

        {/* DATASET PAGINATION */}

        <DatasetPagination datasetPage={datasetPage} datasetTotal={datasetTotal} datasetTotalPages={datasetTotalPages} goToDatasetPage={goToDatasetPage} loading={loading} />
      </div>

      {/* RIGHT-SIDE QUALITY OVERVIEW */}

      <QualityOverview averageScore={averageScore} datasetTotal={datasetTotal} highQualityCount={highQualityCount} totalIssues={totalIssues} user={user} />
    </section>
  );
}
