const Dataset = require("../../models/Dataset");
const DatasetVersion = require("../../models/DatasetVersion");
const Papa = require("papaparse");
const { findDataset } = require("../../services/cleaning/versionService");

const exportDataset = async (req, res) => {
  try {
    const { version } = req.query;

    const dataset = await findDataset(
      req.params.id,
      req.user._id
    );

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found"
      });
    }

    let records = dataset.records;
    let columns = dataset.columns;
    let filename = `${dataset.name}-current.csv`;

    if (version !== undefined) {
      const versionNumber = Number(version);

      if (!Number.isInteger(versionNumber) || versionNumber < 1) {
        return res.status(400).json({
          success: false,
          message: "Invalid version number"
        });
      }

      const datasetVersion = await DatasetVersion.findOne({
        dataset: dataset._id,
        owner: req.user._id,
        versionNumber
      }).select("+records");

      if (!datasetVersion) {
        return res.status(404).json({
          success: false,
          message: "Dataset version not found"
        });
      }

      records = datasetVersion.records;
      columns = datasetVersion.columns?.length
        ? datasetVersion.columns
        : dataset.columns;

      filename = `${dataset.name}-version-${versionNumber}.csv`;
    }

    // Protect exported CSV files against formula injection.
    const safeRecords = records.map(record => {
      const safeRecord = {};

      for (const column of columns) {
        const value = record[column];

        safeRecord[column] =
          typeof value === "string" &&
          /^[\s]*[=+\-@]/.test(value)
            ? `'${value}`
            : value;
      }

      return safeRecord;
    });

    const csv = Papa.unparse(safeRecords, { columns });

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${filename}"`
    );

    return res.status(200).send(csv);
  } catch (error) {
    console.error("Dataset export error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to export dataset"
    });
  }
};

module.exports = { exportDataset };
