export default function useOpenData({
  apiRequest,
  openDataQuery,
  setOpenDataError,
  setOpenDataLoading,
  setOpenDataResults,
  setOpenDataTotal,
}) {
  async function searchOpenData(event) {
    event.preventDefault();

    if (openDataQuery.trim().length < 2) {
      setOpenDataError("Enter at least 2 characters.");
      return;
    }

    setOpenDataLoading(true);
    setOpenDataError("");
    setOpenDataResults([]);

    try {
      const response = await apiRequest(
        `/api/open-data/search?q=${encodeURIComponent(openDataQuery)}&rows=8`,
      );

      const data = await response.json();

      setOpenDataResults(data.datasets || []);
      setOpenDataTotal(data.total || 0);
    } catch (err) {
      setOpenDataError(err.message);
    } finally {
      setOpenDataLoading(false);
    }
  }

  return { searchOpenData };
}
