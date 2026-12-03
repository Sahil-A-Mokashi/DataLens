const REPLACEMENT_METHODS = ["mean", "median", "mode", "custom"];
const ALLOWED_METHODS = [...REPLACEMENT_METHODS, "keep", "drop_rows"];
const EXPECTED_TYPES = ["numeric", "categorical", "boolean", "date"];

module.exports = { REPLACEMENT_METHODS, ALLOWED_METHODS, EXPECTED_TYPES };
