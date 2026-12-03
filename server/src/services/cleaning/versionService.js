const Dataset = require("../../models/Dataset");
const DatasetVersion = require("../../models/DatasetVersion");
const { profileDataset } = require("../profilingService");

const findDataset = async (id, owner) =>
  Dataset.findOne({ _id: id, owner }).select("+records");

const createOriginalVersionIfMissing = async (dataset) => {
  const original = await DatasetVersion.findOne({
    dataset: dataset._id,
    owner: dataset.owner,
    $or: [{ isOriginal: true }, { versionNumber: 1 }]
  });

  if (original) return original;

  const profiling = profileDataset(dataset.records, dataset.columns);

  return DatasetVersion.create({
    dataset: dataset._id,
    owner: dataset.owner,
    versionNumber: 1,
    records: dataset.records,
    columns: dataset.columns,
    originalColumns: dataset.originalColumns || dataset.columns,
    archivedColumns: dataset.archivedColumns || [],
    rowCount: dataset.records.length,
    columnCount: dataset.columns.length,
    profile: profiling.columns,
    qualityScore: profiling.qualityScore,
    qualityMetrics: profiling.qualityMetrics,
    mlReadiness: profiling.mlReadiness,
    issueSummary: profiling.issueSummary,
    outlierSummary: profiling.outlierSummary,
    correctionOpportunities: profiling.correctionOpportunities,
    isOriginal: true,
    changeSummary: {
      operation: "initial",
      description: "Original dataset snapshot"
    }
  });
};

const applyProfilingToDataset = (dataset, records) => {
  const profiling = profileDataset(records, dataset.columns);

  dataset.records = records;
  dataset.rowCount = records.length;
  dataset.columnCount = dataset.columns.length;
  dataset.profile = profiling.columns;
  dataset.qualityScore = profiling.qualityScore;
  dataset.qualityMetrics = profiling.qualityMetrics;
  dataset.issueSummary = profiling.issueSummary;
  dataset.outlierSummary = profiling.outlierSummary;
  dataset.mlReadiness = profiling.mlReadiness;
  dataset.correctionOpportunities = profiling.correctionOpportunities;
  dataset.lastAnalysisAt = profiling.analysedAt;
  dataset.status = "cleaned";

  return profiling;
};

const createVersionSnapshot = async (
  dataset,
  previousQualityScore,
  previousMlReadinessScore,
  changeSummary
) => {
  const latest = await DatasetVersion.findOne({
    dataset: dataset._id,
    owner: dataset.owner
  }).sort({ versionNumber: -1 });

  const versionNumber = latest ? latest.versionNumber + 1 : 1;

  return DatasetVersion.create({
    dataset: dataset._id,
    owner: dataset.owner,
    versionNumber,
    records: dataset.records,
    columns: dataset.columns,
    originalColumns: dataset.originalColumns || dataset.columns,
    archivedColumns: dataset.archivedColumns || [],
    rowCount: dataset.rowCount,
    columnCount: dataset.columnCount,
    profile: dataset.profile,
    qualityScore: dataset.qualityScore,
    previousQualityScore,
    qualityMetrics: dataset.qualityMetrics,
    mlReadiness: dataset.mlReadiness,
    previousMlReadinessScore,
    issueSummary: dataset.issueSummary,
    outlierSummary: dataset.outlierSummary,
    correctionOpportunities: dataset.correctionOpportunities,
    changeSummary,
    isOriginal: false
  });
};

module.exports = { findDataset, createOriginalVersionIfMissing, applyProfilingToDataset, createVersionSnapshot };
