import { ChevronLeft, ChevronRight } from "lucide-react";
import { PAGE_SIZE } from "../constants";

export default function useIssuePaging({
  issuePageInputs,
  issuePages,
  setIssuePageInputs,
  setIssuePages,
  setIssueViewAllRows,
  setSelectedIssueColumn,
}) {
  function setIssueColumn(type, column) {
    setSelectedIssueColumn((previous) => ({
      ...previous,
      [type]: column,
    }));

    setIssuePages((previous) => ({
      ...previous,
      [type]: 1,
    }));

    setIssuePageInputs((previous) => ({
      ...previous,
      [type]: "",
    }));

    setIssueViewAllRows((previous) => ({
      ...previous,
      [type]: false,
    }));
  }

  function goToIssuePage(type, page, totalPages) {
    const nextPage = Math.max(1, Math.min(totalPages, Number(page) || 1));

    setIssuePages((previous) => ({
      ...previous,
      [type]: nextPage,
    }));

    setIssuePageInputs((previous) => ({
      ...previous,
      [type]: "",
    }));
  }

  function getPaginatedRows(rows, type) {
    const page = issuePages[type] || 1;
    const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

    const safePage = Math.min(page, totalPages);

    const start = (safePage - 1) * PAGE_SIZE;

    return {
      rows: rows.slice(start, start + PAGE_SIZE),
      page: safePage,
      totalPages,
      totalRows: rows.length,
      startRow: rows.length ? start + 1 : 0,
      endRow: Math.min(start + PAGE_SIZE, rows.length),
    };
  }

  function renderPagination(type, pagination) {
    const { page, totalPages, totalRows, startRow, endRow } = pagination;

    if (totalRows <= PAGE_SIZE) return null;

    const visiblePages = [];

    for (let number = Math.max(1, page - 2); number <= Math.min(totalPages, page + 2); number++) {
      visiblePages.push(number);
    }

    return (
      <div className="issue-pagination">
        <span className="pagination-summary">
          Showing {startRow}–{endRow} of {totalRows}
        </span>

        <div className="pagination-controls">
          <button
            type="button"
            className="pagination-arrow"
            disabled={page === 1}
            onClick={() => goToIssuePage(type, page - 1, totalPages)}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>

          {visiblePages[0] > 1 && (
            <>
              <button
                type="button"
                className="pagination-number"
                onClick={() => goToIssuePage(type, 1, totalPages)}
              >
                1
              </button>
              {visiblePages[0] > 2 && <span>…</span>}
            </>
          )}

          {visiblePages.map((number) => (
            <button
              type="button"
              key={number}
              className={`pagination-number ${number === page ? "active" : ""}`}
              onClick={() => goToIssuePage(type, number, totalPages)}
            >
              {number}
            </button>
          ))}

          {visiblePages[visiblePages.length - 1] < totalPages && (
            <>
              {visiblePages[visiblePages.length - 1] < totalPages - 1 && <span>…</span>}
              <button
                type="button"
                className="pagination-number"
                onClick={() => goToIssuePage(type, totalPages, totalPages)}
              >
                {totalPages}
              </button>
            </>
          )}

          <button
            type="button"
            className="pagination-arrow"
            disabled={page === totalPages}
            onClick={() => goToIssuePage(type, page + 1, totalPages)}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <form
          className="pagination-jump"
          onSubmit={(event) => {
            event.preventDefault();
            goToIssuePage(type, issuePageInputs[type], totalPages);
          }}
        >
          <label>
            Go to
            <input
              type="number"
              min="1"
              max={totalPages}
              value={issuePageInputs[type]}
              onChange={(event) =>
                setIssuePageInputs((previous) => ({
                  ...previous,
                  [type]: event.target.value,
                }))
              }
              placeholder={String(page)}
            />
          </label>
          <button type="submit" className="secondary-button">
            Go
          </button>
        </form>
      </div>
    );
  }

  return { getPaginatedRows, renderPagination, setIssueColumn };
}
