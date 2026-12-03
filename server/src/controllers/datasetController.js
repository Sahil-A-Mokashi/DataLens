// Aggregates dataset controllers so routes keep a single import point.
module.exports = {
  ...require("./dataset/uploadController"),
  ...require("./dataset/listController"),
  ...require("./dataset/detailController"),
  ...require("./dataset/schemaController"),
  ...require("./dataset/removeColumnController"),
  ...require("./dataset/restoreColumnController"),
  ...require("./dataset/renameColumnController"),
  ...require("./dataset/renameAllColumnsController"),
  ...require("./dataset/addColumnController")
};
