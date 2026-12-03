export default function useSchemaColumns({
  newColumn,
  renameDrafts,
  runColumnOperation,
  setNewColumn,
}) {
  async function addSchemaColumn(event) {
    event.preventDefault();

    await runColumnOperation(
      "add",
      {
        ...newColumn,
        name: newColumn.name.trim(),
      },
      "Column added.",
    );

    setNewColumn({
      name: "",
      type: "fixed",
      value: "",
      start: "1",
      step: "1",
      startDate: "",
      interval: "daily",
      formula: "",
    });
  }

  async function renameSchemaColumn(oldName) {
    const newName = (renameDrafts[oldName] || oldName).trim();

    if (!newName || newName === oldName) return;

    await runColumnOperation("rename", { oldName, newName }, "Column renamed.");
  }

  async function removeSchemaColumn(column) {
    const confirmed = window.confirm(
      `Remove "${column}" from the active dataset? Its values will be archived and can be restored.`,
    );

    if (!confirmed) return;

    await runColumnOperation("remove", { column }, "Column removed.");
  }

  async function restoreSchemaColumn(column) {
    await runColumnOperation("restore", { column }, "Column restored.");
  }

  return { addSchemaColumn, removeSchemaColumn, renameSchemaColumn, restoreSchemaColumn };
}
