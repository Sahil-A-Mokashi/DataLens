import { Upload } from "lucide-react";

export default function PageHeading({ handleFileUpload, uploading }) {
  return (
    <section className="page-heading">
      <div>
        <p className="eyebrow">DATA QUALITY & INTELLIGENCE</p>

        <h1>Data Quality Command Center</h1>

        <p className="subtitle">
          Profile, monitor, clean and prepare your data for reliable analytics and machine learning.
        </p>
      </div>

      <label className="primary-button upload-button">
        <Upload size={17} />

        {uploading ? "Uploading..." : "Upload dataset"}

        <input
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileUpload}
          disabled={uploading}
          hidden
        />
      </label>
    </section>
  );
}
