export default function SchemaAddForm({ addSchemaColumn, newColumn, setNewColumn }) {
  return (
    <form className="schema-add-form" onSubmit={addSchemaColumn}>
      <label>
        New column name
        <input
          required
          maxLength="150"
          value={newColumn.name}
          onChange={(event) =>
            setNewColumn((previous) => ({
              ...previous,
              name: event.target.value,
            }))
          }
          placeholder="e.g. Region"
        />
      </label>

      <label>
        Creation method
        <select
          value={newColumn.type}
          onChange={(event) =>
            setNewColumn((previous) => ({
              ...previous,
              type: event.target.value,
            }))
          }
        >
          <option value="fixed">Same value for all rows</option>
          <option value="increment">Numeric sequence</option>
          <option value="date_sequence">Date sequence</option>
          <option value="formula">Formula</option>
        </select>
      </label>

      {newColumn.type === "fixed" && (
        <label>
          Value
          <input
            value={newColumn.value}
            onChange={(event) =>
              setNewColumn((previous) => ({
                ...previous,
                value: event.target.value,
              }))
            }
          />
        </label>
      )}

      {newColumn.type === "increment" && (
        <>
          <label>
            Start
            <input
              type="number"
              value={newColumn.start}
              onChange={(event) =>
                setNewColumn((previous) => ({
                  ...previous,
                  start: event.target.value,
                }))
              }
            />
          </label>

          <label>
            Step
            <input
              type="number"
              value={newColumn.step}
              onChange={(event) =>
                setNewColumn((previous) => ({
                  ...previous,
                  step: event.target.value,
                }))
              }
            />
          </label>
        </>
      )}

      {newColumn.type === "date_sequence" && (
        <>
          <label>
            Start date
            <input
              type="date"
              required
              value={newColumn.startDate}
              onChange={(event) =>
                setNewColumn((previous) => ({
                  ...previous,
                  startDate: event.target.value,
                }))
              }
            />
          </label>

          <label>
            Interval
            <select
              value={newColumn.interval}
              onChange={(event) =>
                setNewColumn((previous) => ({
                  ...previous,
                  interval: event.target.value,
                }))
              }
            >
              <option value="daily">Daily</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </label>
        </>
      )}

      {newColumn.type === "formula" && (
        <label className="schema-formula-field">
          Formula
          <input
            required
            value={newColumn.formula}
            onChange={(event) =>
              setNewColumn((previous) => ({
                ...previous,
                formula: event.target.value,
              }))
            }
            placeholder="e.g. Age * 2 + 5"
          />
          <small>Use numeric column names, numbers and + − × ÷ parentheses.</small>
        </label>
      )}

      <button className="primary-button" type="submit">
        Add column
      </button>
    </form>
  );
}
