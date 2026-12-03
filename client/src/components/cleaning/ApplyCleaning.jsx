import { Sparkles } from "lucide-react";

export default function ApplyCleaning({
  applyCleaning,
  cleaning,
  columnStrategies,
  invalidStrategies,
  outlierStrategies,
}) {
  return (
    <div className="cleaning-action">
      <button
        className="primary-button"
        onClick={applyCleaning}
        disabled={
          cleaning ||
          [
            ...Object.values(columnStrategies),
            ...Object.values(invalidStrategies),
            ...Object.values(outlierStrategies),
          ].some(
            (strategy) => strategy.method === "custom" && !String(strategy.value || "").trim(),
          ) ||
          Object.values(invalidStrategies).some(
            (strategy) => strategy.method !== "keep" && !strategy.expectedType,
          )
        }
      >
        <Sparkles size={16} />
        {cleaning ? "Applying..." : "Apply cleaning and create new version"}
      </button>
    </div>
  );
}
