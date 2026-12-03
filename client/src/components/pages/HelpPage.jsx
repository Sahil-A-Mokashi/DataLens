import {
  BookOpen,
  ShieldCheck,
  Lightbulb,
  Download,
  Database,
  AlertCircle,
  Mail,
} from "lucide-react";

export default function HelpPage({ currentPage, user }) {
  return (
    <>
      {currentPage === "help" && (
        <section className="page-panel">
          <div className="page-title-block">
            <p className="eyebrow">GUIDES & SUPPORT</p>
            <h1>Help & support</h1>
            <p className="subtitle">
              A practical guide to using DataLens, from uploading a CSV to exporting a cleaned
              version.
            </p>
          </div>
          <div className="help-grid">
            <article className="panel help-card">
              <BookOpen size={22} />
              <h2>1. Upload a dataset</h2>
              <p>
                Choose a CSV file using Upload dataset. DataLens profiles its columns, detects
                missing values, duplicates, invalid values and possible outliers.
              </p>
            </article>
            <article className="panel help-card">
              <ShieldCheck size={22} />
              <h2>2. Review data quality</h2>
              <p>
                Open Datasets and select Review. Check the quality score, completeness, uniqueness,
                schema validation and version history before changing data.
              </p>
            </article>
            <article className="panel help-card">
              <Lightbulb size={22} />
              <h2>3. Fix detected issues</h2>
              <p>
                Open each treatment section, select a column, inspect the flagged rows and choose a
                suitable strategy. Exclude legitimate observations where needed.
              </p>
            </article>
            <article className="panel help-card">
              <Download size={22} />
              <h2>4. Apply and export</h2>
              <p>
                Apply cleaning to create a new version. Recheck the quality metrics and use the
                download actions to export the current dataset or a previous version.
              </p>
            </article>
            <article className="panel help-card">
              <Database size={22} />
              <h2>Open Data Explorer</h2>
              <p>
                Search Ireland's public data catalogue, inspect dataset descriptions and open the
                publisher's page or available resources.
              </p>
            </article>
            <article className="panel help-card">
              <AlertCircle size={22} />
              <h2>Troubleshooting</h2>
              <p>
                Use a valid CSV file, check that the API is connected, refresh the dataset list
                after uploads, and avoid closing the browser while a long operation is running.
              </p>
            </article>
          </div>
          <div className="panel support-panel">
            <div>
              <h2>Still need help?</h2>
              <p>
                Send a message to the DataLens workspace owner. Your default mail app will open with
                the recipient filled in.
              </p>
            </div>
            <a
              className="primary-button"
              href={`mailto:${user?.email || ""}?subject=${encodeURIComponent("DataLens support request")}`}
            >
              <Mail size={16} /> Email support
            </a>
          </div>
        </section>
      )}
    </>
  );
}
