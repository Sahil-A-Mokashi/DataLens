const Dataset = require("../../models/Dataset");
const { createVersionSnapshot, findOwnedDataset, refreshDataset } = require("../../services/datasetService");

exports.removeColumn = async (req, res) => {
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

    if (!dataset.columns.includes(column)) {
      return res.status(400).json({
        success: false,
        message: "Column does not exist"
      });
    }

    if (dataset.columns.length <= 1) {
      return res.status(400).json({
        success: false,
        message:
          "A dataset must retain at least one column"
      });
    }

    const originalIndex =
      dataset.columns.indexOf(column);

    const values = dataset.records.map(
      (record) => record[column]
    );

    const profile = dataset.profile.find(
      (item) => item.column === column
    );

    dataset.archivedColumns.push({
      name: column,
      values,
      originalIndex,
      profile: profile || null,
      removedAt: new Date()
    });

    dataset.records = dataset.records.map((record) => {
      const updated = { ...record };
      delete updated[column];
      return updated;
    });

    dataset.columns = dataset.columns.filter(
      (item) => item !== column
    );

    await refreshDataset(dataset);

    const version = await createVersionSnapshot(
      dataset,
      {
        operation: "remove_column",
        description: `Removed column ${column}`,
        columnsRemoved: 1,
        columnsModified: 1,

        structuralChanges: [
          { action: "remove", column }
        ]
      }
    );

    return res.status(200).json({
      success: true,
      message: `Column "${column}" archived successfully`,
      dataset,
      versionNumber: version.versionNumber
    });
  } catch (error) {
    console.error(
      "Column removal error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to remove column"
    });
  }
};
