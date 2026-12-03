const Dataset = require("../../models/Dataset");
const DatasetVersion = require("../../models/DatasetVersion");

const getDatasetVersions = async (req, res) => {
  try {
    const dataset = await Dataset.findOne({
      _id: req.params.id,
      owner: req.user._id
    }).select("_id name");

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found"
      });
    }

    const versions = await DatasetVersion.find({
      dataset: dataset._id,
      owner: req.user._id
    })
      .select("-records")
      .sort({ versionNumber: 1 });

    return res.status(200).json({
      success: true,

      dataset: {
        id: dataset._id,
        name: dataset.name
      },

      count: versions.length,

      versions: versions.map(version => ({
        id: version._id,
        versionNumber: version.versionNumber,

        label: version.isOriginal
          ? "Original"
          : `Version ${version.versionNumber}`,

        isOriginal: version.isOriginal,
        rowCount: version.rowCount,
        columnCount: version.columnCount,
        columns: version.columns,

        qualityScore: version.qualityScore,
        previousQualityScore: version.previousQualityScore,
        qualityMetrics: version.qualityMetrics,
        mlReadiness: version.mlReadiness,

        issueSummary: version.issueSummary,
        outlierSummary: version.outlierSummary,
        changeSummary: version.changeSummary,

        createdAt: version.createdAt
      }))
    });
  } catch (error) {
    console.error("Version history error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve dataset versions"
    });
  }
};

module.exports = { getDatasetVersions };
