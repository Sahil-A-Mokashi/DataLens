const Dataset = require("../../models/Dataset");
const { createVersionSnapshot, findOwnedDataset, refreshDataset } = require("../../services/datasetService");
const { validateColumnName } = require("../../utils/columnValidation");

exports.renameColumn = async (req, res) => {
  try {
    const { oldName, newName } = req.body;

    if (!validateColumnName(newName)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid new column name"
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

    const trimmedName = newName.trim();

    if (!dataset.columns.includes(oldName)) {
      return res.status(404).json({
        success: false,
        message: "Original column not found"
      });
    }

    if (
      oldName !== trimmedName &&
      (
        dataset.columns.includes(trimmedName) ||
        dataset.archivedColumns.some(
          (item) => item.name === trimmedName
        )
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "A column with this name already exists"
      });
    }

    if (oldName === trimmedName) {
      return res.status(200).json({
        success: true,
        message: "Column name is unchanged"
      });
    }

    dataset.records = dataset.records.map((record) => {
      const updated = { ...record };

      updated[trimmedName] = updated[oldName];

      delete updated[oldName];

      return updated;
    });

    dataset.columns = dataset.columns.map(
      (column) =>
        column === oldName
          ? trimmedName
          : column
    );

    dataset.originalColumns = (
      dataset.originalColumns || []
    ).map(
      (column) =>
        column === oldName
          ? trimmedName
          : column
    );

    dataset.archivedColumns =
      dataset.archivedColumns.map(
        (item) =>
          item.name === oldName
            ? { ...item, name: trimmedName }
            : item
      );

    await refreshDataset(dataset);

    const version = await createVersionSnapshot(
      dataset,
      {
        operation: "rename_column",
        description:
          `Renamed ${oldName} to ${trimmedName}`,
        columnsRenamed: 1,

        structuralChanges: [
          {
            action: "rename",
            oldName,
            newName: trimmedName
          }
        ]
      }
    );

    return res.status(200).json({
      success: true,
      message: "Column renamed successfully",
      dataset,
      versionNumber: version.versionNumber
    });
  } catch (error) {
    console.error(
      "Column rename error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to rename column"
    });
  }
};
