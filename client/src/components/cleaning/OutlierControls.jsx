export default function OutlierControls({ item, setOutlierStrategies, strategy }) {
  return (
    <div className="issue-controls">
      <label>
        Lower constraint
        <input
          type="number"
          value={strategy.lowerBound ?? ""}
          onChange={(event) =>
            setOutlierStrategies((previous) => ({
              ...previous,
              [item.column]: {
                ...strategy,
                lowerBound: event.target.value === "" ? null : Number(event.target.value),
              },
            }))
          }
        />
      </label>

      <label>
        Upper constraint
        <input
          type="number"
          value={strategy.upperBound ?? ""}
          onChange={(event) =>
            setOutlierStrategies((previous) => ({
              ...previous,
              [item.column]: {
                ...strategy,
                upperBound: event.target.value === "" ? null : Number(event.target.value),
              },
            }))
          }
        />
      </label>

      <label>
        Treatment
        <select
          value={strategy.method}
          onChange={(event) =>
            setOutlierStrategies((previous) => ({
              ...previous,
              [item.column]: {
                ...strategy,
                method: event.target.value,
              },
            }))
          }
        >
          <option value="keep">Keep unchanged</option>
          <option value="drop_rows">Remove affected rows</option>
          <option value="median">Replace with median</option>
          <option value="mean">Replace with mean</option>
          <option value="mode">Replace with mode</option>
          <option value="custom">Custom value</option>
        </select>
      </label>

      {strategy.method === "custom" && (
        <label>
          Replacement value
          <input
            value={strategy.value || ""}
            onChange={(event) =>
              setOutlierStrategies((previous) => ({
                ...previous,
                [item.column]: {
                  ...strategy,
                  value: event.target.value,
                },
              }))
            }
          />
        </label>
      )}
    </div>
  );
}
