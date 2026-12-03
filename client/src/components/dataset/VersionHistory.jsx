import VersionsTable from "./VersionsTable";
import VersionDetails from "./VersionDetails";

export default function VersionHistory({ selectedVersion, setSelectedVersion, versions }) {
  return (
    <div className="version-history">
      <h3>Version history</h3>
      <p>Track changes made to this dataset.</p>

      <VersionsTable
        selectedVersion={selectedVersion}
        setSelectedVersion={setSelectedVersion}
        versions={versions}
      />

      {/* SELECTED VERSION DETAILS */}

      <VersionDetails selectedVersion={selectedVersion} setSelectedVersion={setSelectedVersion} />
    </div>
  );
}
