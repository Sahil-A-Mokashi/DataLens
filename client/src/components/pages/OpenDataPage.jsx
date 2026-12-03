import { AlertCircle, ArrowUpRight } from "lucide-react";

export default function OpenDataPage({
  currentPage,
  openDataError,
  openDataLoading,
  openDataQuery,
  openDataResults,
  openDataTotal,
  searchOpenData,
  setOpenDataQuery,
}) {
  return (
    <>
      {currentPage === "open-data" && (
        <section className="panel open-data-panel page-panel" id="open-data">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">EXTERNAL API INTEGRATION</p>
              <h2>Open Data Explorer</h2>
              <p>Discover public datasets from Ireland's open-data catalogue.</p>
            </div>

            <div className="open-data-source">data.gov.ie</div>
          </div>

          <form className="open-data-search" onSubmit={searchOpenData}>
            <input
              type="search"
              value={openDataQuery}
              onChange={(event) => setOpenDataQuery(event.target.value)}
              placeholder="Search public datasets..."
              aria-label="Search public datasets"
            />

            <button className="primary-button" type="submit" disabled={openDataLoading}>
              {openDataLoading ? "Searching..." : "Search catalogue"}
            </button>
          </form>

          {openDataError && (
            <div className="error-message">
              <AlertCircle size={17} />
              {openDataError}
            </div>
          )}

          {openDataLoading && <p>Searching the Irish open-data catalogue...</p>}

          {!openDataLoading && openDataResults.length > 0 && (
            <>
              <p className="open-data-count">
                Showing {openDataResults.length} results from {openDataTotal.toLocaleString()}{" "}
                matching catalogue records.
              </p>

              <div className="open-data-results">
                {openDataResults.map((dataset) => (
                  <article className="open-data-card" key={dataset.id}>
                    <div className="open-data-card-heading">
                      <div>
                        <h3>{dataset.title}</h3>
                        <span>{dataset.organization}</span>
                      </div>

                      <span className="status-pill good">Public dataset</span>
                    </div>

                    <p className="open-data-description">
                      {dataset.description || "No description provided by the publisher."}
                    </p>

                    <div className="open-data-meta">
                      <span>
                        <strong>Licence:</strong> {dataset.license}
                      </span>

                      <span>
                        <strong>Modified:</strong>{" "}
                        {dataset.modified
                          ? new Date(dataset.modified).toLocaleDateString()
                          : "Not specified"}
                      </span>
                    </div>

                    {dataset.tags?.length > 0 && (
                      <div className="open-data-tags">
                        {dataset.tags.slice(0, 5).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    )}

                    {dataset.resources?.length > 0 && (
                      <div className="open-data-resources">
                        <strong>Available resources</strong>

                        {dataset.resources.slice(0, 4).map((resource) => (
                          <a
                            key={resource.id}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {resource.name} ({resource.format})
                            <ArrowUpRight size={14} />
                          </a>
                        ))}
                      </div>
                    )}

                    <a
                      className="open-data-portal-link"
                      href={dataset.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View dataset on data.gov.ie <ArrowUpRight size={15} />
                    </a>
                  </article>
                ))}
              </div>
            </>
          )}

          {!openDataLoading && openDataResults.length === 0 && !openDataError && (
            <p className="open-data-empty">
              Search for transport, housing, population or other public datasets.
            </p>
          )}
        </section>
      )}
    </>
  );
}
