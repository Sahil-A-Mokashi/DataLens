const Dataset = require("../../models/Dataset");
const { findDataset, createOriginalVersionIfMissing, applyProfilingToDataset, createVersionSnapshot } = require("../../services/cleaning/versionService");
const { validateAllStrategies } = require("../../services/cleaning/strategyValidation");
const { computeReplacements } = require("../../services/cleaning/replacements");
const { detectOutlierRows } = require("../../services/cleaning/outlierRows");
const { collectRowsToRemove } = require("../../services/cleaning/rowRemoval");
const { applyValueTreatments, applyOutlierTreatments, removeDuplicateRows } = require("../../services/cleaning/treatments");

const applyCleaning = async (req, res) => {
  try {
    const {
      columnStrategies = {},
      invalidStrategies = {},
      outlierStrategies = {},
      removeDuplicates = true
    } = req.body;

    const strategyGroups = [
      columnStrategies,
      invalidStrategies,
      outlierStrategies
    ];

    for (const strategies of strategyGroups) {
      if (
        !strategies ||
        typeof strategies !== "object" ||
        Array.isArray(strategies)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid cleaning strategy configuration"
        });
      }
    }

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

    const columns = [...dataset.columns];
    const originalRecords = dataset.records.map((record) => ({ ...record }));
    const strategies = { columnStrategies, invalidStrategies, outlierStrategies };

    let replacements;
    try {
      validateAllStrategies(strategies, columns);
      replacements = computeReplacements(strategies, originalRecords);
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const outlierRows = detectOutlierRows(originalRecords, columns, outlierStrategies);
    const rowsToRemove = collectRowsToRemove(strategies, originalRecords, outlierRows);

    // Keep original row indexes so exclusions stay accurate after removals.
    const indexedRecords = originalRecords
      .map((record, originalIndex) => ({ record: { ...record }, originalIndex }))
      .filter((item) => !rowsToRemove.has(item.originalIndex));

    const { missingValuesFilled, invalidValuesReplaced } = applyValueTreatments(indexedRecords, strategies, replacements);
    const outliersReplaced = applyOutlierTreatments(indexedRecords, outlierStrategies, outlierRows, replacements);

    let processedRecords = indexedRecords.map((item) => item.record);
    let duplicateRowsRemoved = 0;
    if (removeDuplicates !== false) {
      ({ records: processedRecords, duplicateRowsRemoved } = removeDuplicateRows(processedRecords, columns));
    }
    const rowsRemoved = rowsToRemove.size;

    if (
      missingValuesFilled === 0 &&
      invalidValuesReplaced === 0 &&
      outliersReplaced === 0 &&
      duplicateRowsRemoved === 0 &&
      rowsRemoved === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "No changes were made. Check the selected strategies and excluded rows."
      });
    }

    const previousQualityScore = dataset.qualityScore;
    const previousMlReadinessScore =
      dataset.mlReadiness?.score ?? null;

    // Preserve the pre-cleaning state before changing the dataset.
    await createOriginalVersionIfMissing(dataset);

    applyProfilingToDataset(dataset, processedRecords);

    const strategySummary = [
      ...Object.entries(columnStrategies).map(([column, strategy]) => ({
        column,
        target: "missing",
        method: strategy.method,
        excludedRows: strategy.excludedRows || []
      })),

      ...Object.entries(invalidStrategies).map(([column, strategy]) => ({
        column,
        target: "invalid",
        expectedType: strategy.expectedType,
        method: strategy.method,
        excludedRows: strategy.excludedRows || []
      })),

      ...Object.entries(outlierStrategies).map(([column, strategy]) => ({
        column,
        target: "outlier",
        method: strategy.method,
        lowerBound: strategy.lowerBound ?? null,
        upperBound: strategy.upperBound ?? null,
        excludedRows: strategy.excludedRows || []
      }))
    ];

    const newVersion = await createVersionSnapshot(
      dataset,
      previousQualityScore,
      previousMlReadinessScore,
      {
        operation: "data_cleaning",
        description: "Missing values, invalid values and outliers processed",
        missingValuesFilled,
        invalidValuesReplaced,
        outliersReplaced,
        duplicateRowsRemoved,
        rowsRemoved,
        columnsModified: strategySummary.length,
        columnStrategies: strategySummary
      }
    );

    await dataset.save();

    return res.status(201).json({
      success: true,
      message: "Cleaning applied and new dataset version created",

      version: {
        id: newVersion._id,
        versionNumber: newVersion.versionNumber,
        rowCount: dataset.rowCount,
        columnCount: dataset.columnCount,
        qualityScore: dataset.qualityScore,
        previousQualityScore,
        qualityMetrics: dataset.qualityMetrics,
        mlReadiness: dataset.mlReadiness,
        outlierSummary: dataset.outlierSummary,
        changeSummary: newVersion.changeSummary,
        createdAt: newVersion.createdAt
      },

      dataset: {
        id: dataset._id,
        rowCount: dataset.rowCount,
        columnCount: dataset.columnCount,
        qualityScore: dataset.qualityScore,
        qualityMetrics: dataset.qualityMetrics,
        mlReadiness: dataset.mlReadiness,
        issueSummary: dataset.issueSummary,
        outlierSummary: dataset.outlierSummary
      }
    });
  } catch (error) {
    console.error("Apply cleaning error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to apply cleaning"
    });
  }
};

module.exports = { applyCleaning };
