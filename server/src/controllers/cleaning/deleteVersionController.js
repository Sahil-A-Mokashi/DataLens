const Dataset = require("../../models/Dataset");
const DatasetVersion = require("../../models/DatasetVersion");

const deleteDatasetVersion = async (req, res) => {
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

    const version = await DatasetVersion.findOne({
      _id: req.params.versionId,
      dataset: dataset._id,
      owner: req.user._id
    });

    if (!version) {
      return res.status(404).json({
        success: false,
        message: "Dataset version not found"
      });
    }

    if (version.isOriginal || version.versionNumber === 1) {
      return res.status(400).json({
        success: false,
        message: "The original dataset version cannot be deleted"
      });
    }

    await DatasetVersion.deleteOne({
      _id: version._id
    });

    // Temporarily use negative version numbers to avoid
    // collisions with the unique version-number index.
    const remaining = await DatasetVersion.find({
      dataset: dataset._id,
      owner: req.user._id
    }).sort({ versionNumber: 1 });

    for (let index = 0; index < remaining.length; index++) {
      await DatasetVersion.updateOne(
        { _id: remaining[index]._id },
        { $set: { versionNumber: -(index + 1) } }
      );
    }

    // Restore sequential positive version numbers.
    for (let index = 0; index < remaining.length; index++) {
      await DatasetVersion.updateOne(
        { _id: remaining[index]._id },
        { $set: { versionNumber: index + 1 } }
      );
    }

    // Restore the dataset from the latest remaining version.
    const latestVersion = await DatasetVersion.findOne({
      dataset: dataset._id,
      owner: req.user._id
    })
      .sort({ versionNumber: -1 })
      .select("+records");

    if (latestVersion) {
      dataset.records = latestVersion.records;

      dataset.columns = latestVersion.columns?.length
        ? latestVersion.columns
        : dataset.columns;

      dataset.originalColumns =
        latestVersion.originalColumns || dataset.originalColumns;

      dataset.archivedColumns =
        latestVersion.archivedColumns || [];

      dataset.rowCount = latestVersion.rowCount;
      dataset.columnCount = latestVersion.columnCount;
      dataset.profile = latestVersion.profile || [];

      dataset.qualityScore = latestVersion.qualityScore;
      dataset.qualityMetrics = latestVersion.qualityMetrics;
      dataset.mlReadiness = latestVersion.mlReadiness;

      dataset.issueSummary = latestVersion.issueSummary;
      dataset.outlierSummary = latestVersion.outlierSummary;

      dataset.correctionOpportunities =
        latestVersion.correctionOpportunities;

      dataset.status = latestVersion.isOriginal
        ? "analysed"
        : "cleaned";

      await dataset.save();
    }

    return res.status(200).json({
      success: true,
      message: "Version deleted and history renumbered successfully",
      deletedVersionId: version._id,
      remainingVersions: remaining.length
    });
  } catch (error) {
    console.error("Version deletion error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete dataset version"
    });
  }
};

module.exports = { deleteDatasetVersion };
