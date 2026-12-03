const calculateDatasetAssessment = (
  records,
  columns,
  columnProfiles
) => {
  const rowCount = records.length;
  const columnCount = columns.length;
  const totalCells = rowCount * columnCount;

  let missingCount = 0;
  let nonMissingCount = 0;
  let schemaCheckedCount = 0;
  let schemaValidCount = 0;
  let whitespaceCount = 0;
  let outlierCount = 0;
  let numericObservationCount = 0;

  columnProfiles.forEach((profile) => {
    missingCount += profile.missingCount;
    nonMissingCount += profile.nonMissingCount;
    whitespaceCount += profile.whitespaceCount;

    if (
      profile.schemaValidation.status === "valid" ||
      profile.schemaValidation.status === "mismatch"
    ) {
      schemaCheckedCount += profile.nonMissingCount;
      schemaValidCount += profile.schemaValidation.validCount;
    }

    outlierCount += profile.outlierDetection.outlierCount;
    numericObservationCount +=
      profile.outlierDetection.eligibleCount;
  });

  // Count duplicated complete rows.
  const rowFrequencies = new Map();

  records.forEach((record) => {
    const key = JSON.stringify(
      columns.map((column) => record[column] ?? null)
    );

    rowFrequencies.set(
      key,
      (rowFrequencies.get(key) || 0) + 1
    );
  });

  let duplicateRows = 0;

  rowFrequencies.forEach((count) => {
    if (count > 1) duplicateRows += count - 1;
  });

  const completeness =
    totalCells > 0
      ? (nonMissingCount / totalCells) * 100
      : null;

  const schemaCompliance =
    schemaCheckedCount > 0
      ? (schemaValidCount / schemaCheckedCount) * 100
      : null;

  const uniqueness =
    rowCount > 0
      ? ((rowCount - duplicateRows) / rowCount) * 100
      : null;

  const consistency =
    nonMissingCount > 0
      ? ((nonMissingCount - whitespaceCount) /
          nonMissingCount) * 100
      : null;

  const validity =
    schemaCompliance;

  // Structural integrity is based on measurable structural
  // indicators, not on whether the dataset is predictive.
  const structuralIntegrity =
    columnCount > 0
      ? (
          columnProfiles.filter(
            (profile) =>
              !profile.isConstant &&
              profile.inferredType !== "empty"
          ).length / columnCount
        ) * 100
      : null;

  const qualityMetrics = {
    completeness:
      completeness === null ? null : Number(completeness.toFixed(2)),
    validity:
      validity === null ? null : Number(validity.toFixed(2)),
    uniqueness:
      uniqueness === null ? null : Number(uniqueness.toFixed(2)),
    consistency:
      consistency === null ? null : Number(consistency.toFixed(2)),
    schemaCompliance:
      schemaCompliance === null
        ? null
        : Number(schemaCompliance.toFixed(2)),
    structuralIntegrity:
      structuralIntegrity === null
        ? null
        : Number(structuralIntegrity.toFixed(2))
  };

  // Quality score uses available assessed dimensions only.
  // Missing dimensions are not silently treated as 100.
  const qualityWeights = {
    completeness: 0.25,
    validity: 0.20,
    uniqueness: 0.15,
    consistency: 0.15,
    schemaCompliance: 0.15,
    structuralIntegrity: 0.10
  };

  let qualityWeightedTotal = 0;
  let qualityAvailableWeight = 0;

  Object.entries(qualityWeights).forEach(([key, weight]) => {
    const value = qualityMetrics[key];

    if (value !== null) {
      qualityWeightedTotal += value * weight;
      qualityAvailableWeight += weight;
    }
  });

  const qualityScore =
    qualityAvailableWeight > 0
      ? Number(
          (qualityWeightedTotal / qualityAvailableWeight).toFixed(2)
        )
      : null;

  // ML readiness is an initial heuristic assessment.
  // Outliers are deliberately not treated as automatic errors.
  const readinessWeights = {
    completeness: 0.25,
    validity: 0.20,
    uniqueness: 0.15,
    consistency: 0.15,
    schemaCompliance: 0.15,
    structuralIntegrity: 0.10
  };

  let readinessTotal = 0;
  let readinessAvailableWeight = 0;

  Object.entries(readinessWeights).forEach(([key, weight]) => {
    const value = qualityMetrics[key];

    if (value !== null) {
      readinessTotal += value * weight;
      readinessAvailableWeight += weight;
    }
  });

  const currentReadiness =
    readinessAvailableWeight > 0
      ? readinessTotal / readinessAvailableWeight
      : null;

  // Potential readiness assumes measurable missing values,
  // schema mismatches, duplicate rows and whitespace issues
  // can be corrected. It does not assume outliers are errors.
  const potentialMetrics = {
    ...qualityMetrics,
    completeness: completeness === null ? null : 100,
    validity: validity === null ? null : 100,
    schemaCompliance:
      schemaCompliance === null ? null : 100,
    uniqueness: uniqueness === null ? null : 100,
    consistency: consistency === null ? null : 100
  };

  let potentialTotal = 0;
  let potentialAvailableWeight = 0;

  Object.entries(readinessWeights).forEach(([key, weight]) => {
    const value = potentialMetrics[key];

    if (value !== null) {
      potentialTotal += value * weight;
      potentialAvailableWeight += weight;
    }
  });

  const potentialReadiness =
    potentialAvailableWeight > 0
      ? Number(
          (potentialTotal / potentialAvailableWeight).toFixed(2)
        )
      : null;

  const outlierPercentage =
    numericObservationCount > 0
      ? Number(
          ((outlierCount / numericObservationCount) * 100).toFixed(2)
        )
      : 0;

  const correctionOpportunities = {
    missingValues: missingCount,
    schemaMismatches: columnProfiles.reduce(
      (total, profile) =>
        total + profile.schemaValidation.mismatchCount,
      0
    ),
    duplicateRows,
    whitespaceValues: whitespaceCount,
    outliers: outlierCount
  };

  return {
    qualityScore,
    qualityMetrics,

    outlierSummary: {
      totalOutliers: outlierCount,
      numericObservations: numericObservationCount,
      outlierPercentage,
      affectedColumns: columnProfiles.filter(
        (profile) => profile.outlierDetection.outlierCount > 0
      ).length
    },

    issueSummary: {
      missingValues: missingCount,
      duplicateRows,
      invalidValues: correctionOpportunities.schemaMismatches,
      outliers: outlierCount
    },

    mlReadiness: {
      score:
        currentReadiness === null
          ? null
          : Number(currentReadiness.toFixed(2)),
      potentialScore: potentialReadiness,
      improvementOpportunity:
        currentReadiness === null || potentialReadiness === null
          ? null
          : Number(
              (potentialReadiness - currentReadiness).toFixed(2)
            ),
      level:
        currentReadiness === null
          ? null
          : currentReadiness >= 80
            ? "high"
            : currentReadiness >= 60
              ? "moderate"
              : "low",
      warnings: [],
      scoreType: "heuristic_readiness_not_model_accuracy"
    },

    correctionOpportunities
  };
};

module.exports = { calculateDatasetAssessment };
