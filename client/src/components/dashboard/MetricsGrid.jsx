import { Database, FileSpreadsheet, AlertCircle, ShieldCheck } from "lucide-react";
import MetricCard from "../common/MetricCard";

export default function MetricsGrid({ averageScore, datasetTotal, totalIssues, totalRows }) {
  return (
    <section className="metrics-grid">
      <MetricCard
        title="Total datasets"
        value={datasetTotal.toLocaleString()}
        note="Your uploaded datasets"
        icon={<Database />}
      />

      <MetricCard
        title="Records analysed"
        value={totalRows.toLocaleString()}
        note="Across the loaded datasets"
        icon={<FileSpreadsheet />}
      />

      <MetricCard
        title="Quality issues"
        value={totalIssues.toLocaleString()}
        note="Missing, duplicate and invalid values"
        icon={<AlertCircle />}
      />

      <MetricCard
        title="Average quality score"
        value={`${averageScore}%`}
        note="Average across the loaded datasets"
        icon={<ShieldCheck />}
      />
    </section>
  );
}
