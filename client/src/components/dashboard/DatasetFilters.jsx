export default function DatasetFilters({
  datasetSortOrder,
  dateFilterField,
  dateFrom,
  dateTo,
  setDatasetSortOrder,
  setDateFilterField,
  setDateFrom,
  setDateTo,
}) {
  return (
    <div className="dataset-filters">
      <label>
        Date field
        <select
          value={dateFilterField}
          onChange={(event) => setDateFilterField(event.target.value)}
        >
          <option value="uploaded">Upload date</option>
          <option value="analysed">Last analysed</option>
        </select>
      </label>

      <label>
        From
        <input type="date" value={dateFrom} onChange={(event) => setDateFrom(event.target.value)} />
      </label>

      <label>
        To
        <input
          type="date"
          value={dateTo}
          min={dateFrom || undefined}
          onChange={(event) => setDateTo(event.target.value)}
        />
      </label>

      <label>
        Sort
        <select
          value={datasetSortOrder}
          onChange={(event) => setDatasetSortOrder(event.target.value)}
        >
          <option value="recent">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </label>

      {(dateFrom || dateTo) && (
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setDateFrom("");
            setDateTo("");
          }}
        >
          Clear dates
        </button>
      )}
    </div>
  );
}
