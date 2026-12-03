const Dataset = require("../../models/Dataset");
const { isMissing, median } = require("../../services/profilingService");
const { round } = require("../../utils/math");
const { findDataset } = require("../../services/cleaning/versionService");

const previewCleaning = async (req, res) => {
  try {
    const dataset = await findDataset(req.params.id, req.user._id);

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found"
      });
    }

    const records = dataset.records;
    const columns = dataset.columns;

    const missingCells = [];
    const missingColumns = [];
    const schemaColumns = [];
    const outlierColumns = [];
    const seenRows = new Set();
    const duplicateRows = [];

    columns.forEach((column) => {
      const values = records.map((record) => record[column]);
      const nonMissing = values.filter((value) => !isMissing(value));
      const missingCount = values.length - nonMissing.length;

      const profile = dataset.profile?.find(
        (item) => item.column === column
      );

      if (missingCount > 0) {
        const inferredType = profile?.inferredType || "categorical";

        const availableStrategies = [
          { value: "custom", label: "Custom value" },
          { value: "keep", label: "Keep unchanged" },
          { value: "drop_rows", label: "Remove affected rows" }
        ];

        if (inferredType === "numeric") {
          availableStrategies.unshift(
            { value: "mean", label: "Mean" },
            { value: "median", label: "Median" },
            { value: "mode", label: "Mode" }
          );
        } else {
          availableStrategies.unshift({
            value: "mode",
            label: "Most frequent value (mode)"
          });
        }

        missingColumns.push({
          column,
          inferredType,
          missingCount,
          missingPercentage: round(
            (missingCount / Math.max(records.length, 1)) * 100
          ),
          suggestedMethod: inferredType === "numeric" ? "median" : "mode",
          availableStrategies
        });
      }

      if (
        profile?.schemaValidation?.status === "mismatch" ||
        profile?.inferredType === "mixed"
      ) {
        schemaColumns.push({
          column,
          inferredType: profile.inferredType,
          mismatchCount: profile.schemaValidation?.mismatchCount || 0,
          mismatches: profile.schemaValidation?.mismatches || []
        });
      }

      const outlierDetection = profile?.outlierDetection;

      if (outlierDetection?.outlierCount > 0) {
        outlierColumns.push({
          column,
          outlierCount: outlierDetection.outlierCount,
          outlierPercentage: outlierDetection.outlierPercentage,
          lowerBound: outlierDetection.lowerBound,
          upperBound: outlierDetection.upperBound,
          outliers: outlierDetection.outliers || [],
          suggestedMethod: "median",
          availableStrategies: [
            { value: "mean", label: "Replace with mean" },
            { value: "median", label: "Replace with median" },
            { value: "mode", label: "Replace with mode" },
            { value: "custom", label: "Custom value" },
            { value: "drop_rows", label: "Remove affected rows" },
            { value: "keep", label: "Keep unchanged" }
          ]
        });
      }

      values.forEach((value, index) => {
        if (isMissing(value)) {
          missingCells.push({ row: index + 2, column });
        }
      });
    });

    records.forEach((record, index) => {
      const key = JSON.stringify(
        columns.map((column) => record[column] ?? null)
      );

      if (seenRows.has(key)) {
        duplicateRows.push(index + 2);
      } else {
        seenRows.add(key);
      }
    });

    return res.status(200).json({
      success: true,
      message: "Cleaning preview generated",
      preview: {
        datasetId: dataset._id,
        datasetName: dataset.name,
        totalRows: records.length,
        totalColumns: columns.length,
        missingCells,
        missingColumns,
        schemaColumns,
        outlierColumns,
        duplicateRows,
        missingValuesFound: missingCells.length,
        duplicateRowsFound: duplicateRows.length,
        totalOutliers: outlierColumns.reduce(
          (total, item) => total + item.outlierCount,
          0
        ),
        currentQualityScore: dataset.qualityScore,
        currentMlReadiness: dataset.mlReadiness,
        currentQualityMetrics: dataset.qualityMetrics
      }
    });
  } catch (error) {
    console.error("Cleaning preview error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate cleaning preview"
    });
  }
};

module.exports = { previewCleaning };
