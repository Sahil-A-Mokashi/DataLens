const Dataset = require("../../models/Dataset");
const { createVersionSnapshot, findOwnedDataset, refreshDataset } = require("../../services/datasetService");
const { validateColumnName } = require("../../utils/columnValidation");

exports.renameAllColumns = async (req, res) => {
  try {
    const { renames } = req.body;

    if (
      !renames ||
      typeof renames !== "object" ||
      Array.isArray(renames)
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a column rename mapping"
      });
    }

    const dataset = await findOwnedDataset(
      req.params.id,
      req.user._id
    );

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found"
      });
    }

    const newColumns = dataset.columns.map(
      (column) =>
        Object.prototype.hasOwnProperty.call(
          renames,
          column
        )
          ? String(renames[column]).trim()
          : column
    );

    if (
      newColumns.some(
        (column) => !validateColumnName(column)
      ) ||
      new Set(newColumns).size !== newColumns.length
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Column names must be non-empty and unique"
      });
    }

    const changed = dataset.columns.filter(
      (column, index) =>
        column !== newColumns[index]
    );

    if (!changed.length) {
      return res.status(200).json({
        success: true,
        message:
          "No column names needed changing"
      });
    }

    const renameMap = {};

    dataset.columns.forEach((column, index) => {
      renameMap[column] = newColumns[index];
    });

    dataset.records = dataset.records.map((record) => {
      const updated = {};

      dataset.columns.forEach((column) => {
        updated[renameMap[column]] = record[column];
      });

      return updated;
    });

    dataset.columns = newColumns;

    dataset.originalColumns = (
      dataset.originalColumns || []
    ).map(
      (column) => renameMap[column] || column
    );

    dataset.archivedColumns =
      dataset.archivedColumns.map((item) => ({
        ...item,
        name: renameMap[item.name] || item.name
      }));

    await refreshDataset(dataset);

    const version = await createVersionSnapshot(
      dataset,
      {
        operation: "bulk_rename_columns",
        description:
          `Renamed ${changed.length} columns`,
        columnsRenamed: changed.length,

        structuralChanges: changed.map(
          (oldName) => ({
            action: "rename",
            oldName,
            newName: renameMap[oldName]
          })
        )
      }
    );

    return res.status(200).json({
      success: true,
      message: "Columns renamed successfully",
      dataset,
      versionNumber: version.versionNumber
    });
  } catch (error) {
    console.error(
      "Bulk rename error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to rename columns"
    });
  }
};
