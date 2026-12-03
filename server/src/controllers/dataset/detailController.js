const Dataset = require("../../models/Dataset");
const DatasetVersion = require("../../models/DatasetVersion");
const { findOwnedDataset } = require("../../services/datasetService");

exports.getDatasetById = async (req, res) => {
  try {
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

    return res.status(200).json({
      success: true,
      dataset
    });
  } catch (error) {
    console.error(
      "Dataset retrieval error:",
      error.message
    );

    return res.status(400).json({
      success: false,
      message: "Invalid dataset ID"
    });
  }
};

exports.deleteDataset = async (req, res) => {
  try {
    const dataset = await Dataset.findOne({
      _id: req.params.id,
      owner: req.user._id
    });

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found"
      });
    }

    await DatasetVersion.deleteMany({
      dataset: dataset._id,
      owner: req.user._id
    });

    await Dataset.deleteOne({
      _id: dataset._id,
      owner: req.user._id
    });

    return res.status(200).json({
      success: true,
      message:
        "Dataset and its version history deleted successfully"
    });
  } catch (error) {
    console.error(
      "Dataset deletion error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to delete dataset"
    });
  }
};
