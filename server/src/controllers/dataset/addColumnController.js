const Dataset = require("../../models/Dataset");
const { createVersionSnapshot, findOwnedDataset, refreshDataset } = require("../../services/datasetService");
const { validateColumnName } = require("../../utils/columnValidation");
const { evaluateFormula } = require("../../utils/formulaEvaluator");

exports.addColumn = async (req, res) => {
  try {
    const {
      name,
      type,
      value,
      start,
      step,
      startDate,
      interval,
      formula
    } = req.body;

    if (!validateColumnName(name)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid column name"
      });
    }

    const dataset = await findOwnedDataset(
      req.params.id,
      req.user._id
    );

    if (!dataset) {
      return res.status(404).json({
        success: false,
        message: "Dataset not found"
      });
    }

    const columnName = name.trim();

    if (
      dataset.columns.includes(columnName) ||
      dataset.archivedColumns.some(
        (item) => item.name === columnName
      )
    ) {
      return res.status(400).json({
        success: false,
        message:
          "This column name is already in use"
      });
    }

    let values = [];

    switch (type) {
      case "fixed":
        values = dataset.records.map(
          () => value ?? ""
        );
        break;

      case "increment": {
        const first = Number(start ?? 1);
        const increment = Number(step ?? 1);

        if (
          !Number.isFinite(first) ||
          !Number.isFinite(increment)
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Start and step must be valid numbers"
          });
        }

        values = dataset.records.map(
          (_, index) =>
            first + index * increment
        );

        break;
      }

      case "date_sequence": {
        const firstDate = new Date(startDate);

        const allowedIntervals = [
          "daily",
          "monthly",
          "yearly"
        ];

        if (
          Number.isNaN(firstDate.getTime()) ||
          !allowedIntervals.includes(interval)
        ) {
          return res.status(400).json({
            success: false,
            message:
              "Provide a valid start date and interval"
          });
        }

        values = dataset.records.map((_, index) => {
          const date = new Date(firstDate);

          if (interval === "daily") {
            date.setDate(date.getDate() + index);
          } else if (interval === "monthly") {
            date.setMonth(date.getMonth() + index);
          } else {
            date.setFullYear(
              date.getFullYear() + index
            );
          }

          return date.toISOString().slice(0, 10);
        });

        break;
      }

      case "formula":
        if (
          !formula ||
          typeof formula !== "string"
        ) {
          return res.status(400).json({
            success: false,
            message: "Provide a valid formula"
          });
        }

        try {
          values = dataset.records.map(
            (record) =>
              evaluateFormula(formula, record)
          );
        } catch (error) {
          return res.status(400).json({
            success: false,
            message: error.message
          });
        }

        break;

      default:
        return res.status(400).json({
          success: false,
          message:
            "Unsupported column creation type"
        });
    }

    dataset.records = dataset.records.map(
      (record, index) => ({
        ...record,
        [columnName]: values[index]
      })
    );

    dataset.columns.push(columnName);

    await refreshDataset(dataset);

    const version = await createVersionSnapshot(
      dataset,
      {
        operation: "add_column",
        description: `Added column ${columnName}`,
        columnsAdded: 1,

        structuralChanges: [
          {
            action: "add",
            column: columnName,
            type
          }
        ]
      }
    );

    return res.status(201).json({
      success: true,
      message:
        `Column "${columnName}" added successfully`,
      dataset,
      versionNumber: version.versionNumber
    });
  } catch (error) {
    console.error(
      "Add column error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to add column"
    });
  }
};
