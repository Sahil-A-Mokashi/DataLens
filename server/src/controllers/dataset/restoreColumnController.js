const Dataset = require("../../models/Dataset");
const { createVersionSnapshot, findOwnedDataset, refreshDataset } = require("../../services/datasetService");

exports.restoreColumn = async (req, res) => {
  try {
    const { column } = req.body;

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

    const archivedIndex =
      dataset.archivedColumns.findIndex(
        (item) => item.name === column
      );

    if (archivedIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Archived column not found"
      });
    }

    if (dataset.columns.includes(column)) {
      return res.status(400).json({
        success: false,
        message:
          "A column with this name already exists"
      });
    }

    const archived =
      dataset.archivedColumns[archivedIndex];

    if (
      !Array.isArray(archived.values) ||
      archived.values.length !== dataset.records.length
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Archived column values cannot be restored safely"
      });
    }

    dataset.records = dataset.records.map(
      (record, index) => ({
        ...record,
        [column]: archived.values[index]
      })
    );

    const insertAt = Math.max(
      0,
      Math.min(
        archived.originalIndex ?? dataset.columns.length,
        dataset.columns.length
      )
    );

    dataset.columns.splice(insertAt, 0, column);

    dataset.archivedColumns.splice(
      archivedIndex,
      1
    );

    await refreshDataset(dataset);

    const version = await createVersionSnapshot(
      dataset,
      {
        operation: "restore_column",
        description: `Restored column ${column}`,
        columnsAdded: 1,

        structuralChanges: [
          { action: "restore", column }
        ]
      }
    );

    return res.status(200).json({
      success: true,
      message: `Column "${column}" restored successfully`,
      dataset,
      versionNumber: version.versionNumber
    });
  } catch (error) {
    console.error(
      "Column restoration error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to restore column"
    });
  }
};
