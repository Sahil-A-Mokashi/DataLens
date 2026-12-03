import { ChevronDown } from "lucide-react";

export default function MissingTreatment({
  cleaningPreview,
  columnStrategies,
  missingSectionOpen,
  setColumnStrategies,
  setMissingSectionOpen,
}) {
  return (
    <div className="column-cleaning-section">
      <button
        className="section-toggle"
        type="button"
        onClick={() => setMissingSectionOpen((value) => !value)}
        aria-expanded={missingSectionOpen}
      >
        <span>
          <h3>Missing Value Cleaning</h3>
          <small>{cleaningPreview.missingValuesFound || 0} missing cells detected</small>
        </span>

        <ChevronDown
          className={missingSectionOpen ? "section-chevron open" : "section-chevron"}
          size={18}
        />
      </button>

      {missingSectionOpen && (
        <>
          <p>
            Select how DataLens should handle missing values in each column. You can choose a
            different method for every column.
          </p>

          {cleaningPreview.missingColumns?.length ? (
            cleaningPreview.missingColumns.map((item) => {
              const selected = columnStrategies[item.column] || {
                method: item.suggestedMethod || "keep",
                value: "",
              };

              return (
                <div className="column-strategy-card" key={item.column}>
                  <div className="column-strategy-info">
                    <strong>{item.column}</strong>
                    <span>
                      {item.inferredType} · {item.missingCount} missing values (
                      {item.missingPercentage}%)
                    </span>
                  </div>

                  <label>
                    Cleaning method
                    <select
                      value={selected.method}
                      onChange={(event) =>
                        setColumnStrategies((previous) => ({
                          ...previous,
                          [item.column]: {
                            ...previous[item.column],
                            method: event.target.value,
                          },
                        }))
                      }
                    >
                      {(item.availableStrategies || []).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  {selected.method === "custom" && (
                    <label>
                      Custom replacement value
                      <input
                        type="text"
                        value={selected.value || ""}
                        placeholder={`Enter replacement for ${item.column}`}
                        onChange={(event) =>
                          setColumnStrategies((previous) => ({
                            ...previous,
                            [item.column]: {
                              ...previous[item.column],
                              method: "custom",
                              value: event.target.value,
                            },
                          }))
                        }
                      />
                    </label>
                  )}
                </div>
              );
            })
          ) : (
            <p>No missing values require a column-specific strategy.</p>
          )}
        </>
      )}
    </div>
  );
}
