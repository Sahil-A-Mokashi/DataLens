import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

export default function DatasetPagination({
  datasetPage,
  datasetTotal,
  datasetTotalPages,
  goToDatasetPage,
  loading,
}) {
  return (
    <>
      {datasetTotalPages > 1 && (
        <div className="dataset-pagination">
          <span>
            Page {datasetPage} of {datasetTotalPages}
            {" · "}
            {datasetTotal.toLocaleString()} datasets
          </span>

          <div className="pagination-controls">
            <button
              type="button"
              className="pagination-arrow"
              disabled={datasetPage <= 1 || loading}
              onClick={() => goToDatasetPage(datasetPage - 1)}
              aria-label="Previous dataset page"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: datasetTotalPages }, (_, index) => index + 1)
              .filter(
                (page) =>
                  Math.abs(page - datasetPage) <= 2 || page === 1 || page === datasetTotalPages,
              )
              .map((page, index, visible) => (
                <React.Fragment key={page}>
                  {index > 0 && page - visible[index - 1] > 1 && <span>…</span>}

                  <button
                    type="button"
                    className={`pagination-number ${page === datasetPage ? "active" : ""}`}
                    onClick={() => goToDatasetPage(page)}
                    disabled={loading}
                  >
                    {page}
                  </button>
                </React.Fragment>
              ))}

            <button
              type="button"
              className="pagination-arrow"
              disabled={datasetPage >= datasetTotalPages || loading}
              onClick={() => goToDatasetPage(datasetPage + 1)}
              aria-label="Next dataset page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
