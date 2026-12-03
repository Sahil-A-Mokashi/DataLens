const round = (value) =>
  value === null || value === undefined
    ? null
    : Number(Number(value).toFixed(2));

module.exports = { round };
