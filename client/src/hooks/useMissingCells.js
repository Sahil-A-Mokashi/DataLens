export default function useMissingCells({
  MISSING_CELLS_PER_PAGE,
  cleaningPreview,
  missingCellsPage,
}) {
  const missingCells = cleaningPreview?.missingCells || [];

  const missingCellsTotalPages = Math.max(
    1,
    Math.ceil(missingCells.length / MISSING_CELLS_PER_PAGE),
  );

  const paginatedMissingCells = missingCells.slice(
    (missingCellsPage - 1) * MISSING_CELLS_PER_PAGE,
    missingCellsPage * MISSING_CELLS_PER_PAGE,
  );

  const missingCellsStart = missingCells.length
    ? (missingCellsPage - 1) * MISSING_CELLS_PER_PAGE + 1
    : 0;

  const missingCellsEnd = Math.min(missingCellsPage * MISSING_CELLS_PER_PAGE, missingCells.length);

  return {
    missingCells,
    missingCellsEnd,
    missingCellsStart,
    missingCellsTotalPages,
    paginatedMissingCells,
  };
}
