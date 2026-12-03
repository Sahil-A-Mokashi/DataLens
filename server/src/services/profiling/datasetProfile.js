const { profileColumn } = require("./columnProfile");
const { calculateDatasetAssessment } = require("./assessment");

const profileDataset = (records, columns) => {
  const columnProfiles = columns.map((column) =>
    profileColumn(records, column)
  );

  const assessment = calculateDatasetAssessment(
    records,
    columns,
    columnProfiles
  );

  return {
    rowCount: records.length,
    columnCount: columns.length,
    columns: columnProfiles,
    ...assessment,
    analysedAt: new Date()
  };
};

module.exports = { profileDataset };
