export default function InvalidControls({ item, setInvalidStrategies, strategy }) {
  return (
    <div className="issue-controls">
      <label>
        Expected type
        <select
          value={strategy.expectedType || ""}
          onChange={(event) =>
            setInvalidStrategies((previous) => ({
              ...previous,
              [item.column]: {
                ...strategy,
                expectedType: event.target.value,
              },
            }))
          }
        >
          <option value="">Select type</option>
          <option value="numeric">Numeric</option>
          <option value="categorical">Text / Categorical</option>
          <option value="boolean">Boolean</option>
          <option value="date">Date</option>
        </select>
      </label>

      <label>
        Treatment
        <select
          value={strategy.method}
          onChange={(event) =>
            setInvalidStrategies((previous) => ({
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
          <option value="mode">Replace with mode</option>
          <option value="median">Replace with median</option>
          <option value="mean">Replace with mean</option>
          <option value="custom">Custom value</option>
        </select>
      </label>

      {strategy.method === "custom" && (
        <label>
          Replacement value
          <input
            value={strategy.value || ""}
            onChange={(event) =>
              setInvalidStrategies((previous) => ({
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
