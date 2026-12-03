const Dataset = require("../../models/Dataset");
const { findOwnedDataset } = require("../../services/datasetService");
const { validateValuesAgainstType } = require("../../utils/columnValidation");

exports.validateDatasetSchema = async (req, res) => {
  try {
    const { column, expectedType } = req.body;

    const allowedTypes = [
      "numeric",
      "categorical",
      "boolean",
      "date"
    ];

    if (
      !column ||
      !allowedTypes.includes(expectedType)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide a valid column and expected data type"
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

    if (!dataset.columns.includes(column)) {
      return res.status(400).json({
        success: false,
        message:
          "The selected column does not exist in this dataset"
      });
    }

    const values = dataset.records.map(
      (record) => record[column]
    );

    const validation = validateValuesAgainstType(
      values,
      expectedType
    );

    return res.status(200).json({
      success: true,
      message: "Column schema validation completed",
      column,
      validation
    });
  } catch (error) {
    console.error(
      "Schema validation error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to validate column schema"
    });
  }
};
