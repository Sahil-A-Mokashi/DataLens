import { Download } from "lucide-react";

export default function ExportActions({ exportDataset, selectedDataset, versions }) {
  return (
    <div className="export-actions">
      <button className="secondary-button" onClick={() => exportDataset(selectedDataset)}>
        <Download size={16} />
        Download current dataset
      </button>

      {versions
        .filter((version) => version.versionNumber > 1)
        .map((version) => (
          <button
            key={version.versionNumber}
            className="secondary-button"
            onClick={() => exportDataset(selectedDataset, version.versionNumber)}
          >
            <Download size={16} />
            Download V{version.versionNumber}
          </button>
        ))}
    </div>
  );
}
