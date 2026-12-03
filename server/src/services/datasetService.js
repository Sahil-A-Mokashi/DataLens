const { profileDataset } = require("./profilingService");
const mongoose = require("mongoose");
const Dataset = require("../models/Dataset");
const DatasetVersion = require("../models/DatasetVersion");

const applyAssessment = (dataset, profiling) => {
  dataset.rowCount = profiling.rowCount;
  dataset.columnCount = profiling.columnCount;
  dataset.profile = profiling.columns;
  dataset.qualityScore = profiling.qualityScore;
  dataset.qualityMetrics = profiling.qualityMetrics;
  dataset.issueSummary = profiling.issueSummary;
  dataset.outlierSummary = profiling.outlierSummary;
  dataset.mlReadiness = profiling.mlReadiness;
  dataset.correctionOpportunities =
    profiling.correctionOpportunities;
  dataset.lastAnalysisAt = profiling.analysedAt;
  dataset.status = "analysed";
};

const createVersionSnapshot = async (
  dataset,
  changeSummary = {}
) => {
  const latest = await DatasetVersion.findOne({
    dataset: dataset._id,
    owner: dataset.owner
  }).sort({ versionNumber: -1 });

  const versionNumber = latest
    ? latest.versionNumber + 1
    : 1;

  return DatasetVersion.create({
    dataset: dataset._id,
    owner: dataset.owner,
    versionNumber,

    records: dataset.records,
    columns: dataset.columns,
    originalColumns: dataset.originalColumns,
    archivedColumns: dataset.archivedColumns,

    rowCount: dataset.rowCount,
    columnCount: dataset.columnCount,

    profile: dataset.profile,

    qualityScore: dataset.qualityScore,
    previousQualityScore:
      latest?.qualityScore ?? null,

    qualityMetrics: dataset.qualityMetrics,
    mlReadiness: dataset.mlReadiness,
    previousMlReadinessScore:
      latest?.mlReadiness?.score ?? null,

    issueSummary: dataset.issueSummary,
    outlierSummary: dataset.outlierSummary,
    correctionOpportunities:
      dataset.correctionOpportunities,

    changeSummary: {
      operation: changeSummary.operation || "structural_change",
      description:
        changeSummary.description || "Dataset structure updated",
      ...changeSummary
    },

    isOriginal: false
  });
};

const findOwnedDataset = async (id, owner) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  return Dataset.findOne({
    _id: id,
    owner
  }).select("+records");
};

const refreshDataset = async (dataset) => {
  const profiling = profileDataset(
    dataset.records,
    dataset.columns
  );

  applyAssessment(dataset, profiling);
  dataset.columnCount = dataset.columns.length;

  await dataset.save();

  return profiling;
};

module.exports = { applyAssessment, createVersionSnapshot, findOwnedDataset, refreshDataset };
