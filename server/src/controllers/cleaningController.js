// Aggregates cleaning controllers so routes keep a single import point.
module.exports = {
  ...require("./cleaning/previewController"),
  ...require("./cleaning/applyController"),
  ...require("./cleaning/exportController"),
  ...require("./cleaning/versionsController"),
  ...require("./cleaning/deleteVersionController")
};
