const { profileDataset } = require("../../services/profilingService");
const Papa = require("papaparse");
const Dataset = require("../../models/Dataset");
const DatasetVersion = require("../../models/DatasetVersion");
const { upload } = require("../../middleware/uploadMiddleware");

exports.uploadCSV = [
  upload.single("file"),

  async (req, res) => {
    let createdDataset = null;

    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Please select a CSV file"
        });
      }

      const csvContent =
        req.file.buffer.toString("utf8");

      const parsed = Papa.parse(csvContent, {
        header: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.trim(),
        transform: (value) =>
          typeof value === "string"
            ? value.trim()
            : value
      });

      if (parsed.errors.length > 0) {
        return res.status(400).json({
          success: false,
          message: "The CSV contains parsing errors",
          errors: parsed.errors.slice(0, 5)
        });
      }

      const columns = parsed.meta.fields || [];
      const records = parsed.data;

      if (!columns.length || !records.length) {
        return res.status(400).json({
          success: false,
          message:
            "The CSV file is empty or has no valid columns"
        });
      }

      if (columns.some((column) => !column)) {
        return res.status(400).json({
          success: false,
          message: "The CSV contains an empty column name"
        });
      }

      if (new Set(columns).size !== columns.length) {
        return res.status(400).json({
          success: false,
          message:
            "The CSV contains duplicate column names"
        });
      }

      const profiling = profileDataset(
        records,
        columns
      );

      createdDataset = await Dataset.create({
        owner: req.user._id,

        name: req.file.originalname.replace(
          /\.csv$/i,
          ""
        ),

        originalFilename: req.file.originalname,

        columns,
        originalColumns: [...columns],

        rowCount: records.length,
        columnCount: columns.length,

        records,

        qualityScore: profiling.qualityScore,
        qualityMetrics: profiling.qualityMetrics,
        issueSummary: profiling.issueSummary,
        outlierSummary: profiling.outlierSummary,
        mlReadiness: profiling.mlReadiness,

        correctionOpportunities:
          profiling.correctionOpportunities,

        profile: profiling.columns,
        lastAnalysisAt: profiling.analysedAt,

        status: "analysed"
      });

      await DatasetVersion.create({
        dataset: createdDataset._id,
        owner: req.user._id,
        versionNumber: 1,

        records,
        columns,
        originalColumns: [...columns],
        archivedColumns: [],

        rowCount: records.length,
        columnCount: columns.length,

        profile: profiling.columns,

        qualityScore: profiling.qualityScore,
        qualityMetrics: profiling.qualityMetrics,
        mlReadiness: profiling.mlReadiness,

        issueSummary: profiling.issueSummary,
        outlierSummary: profiling.outlierSummary,

        correctionOpportunities:
          profiling.correctionOpportunities,

        isOriginal: true,

        changeSummary: {
          operation: "initial",
          description: "Original CSV uploaded"
        }
      });

      return res.status(201).json({
        success: true,
        message: "CSV uploaded and analysed successfully",

        dataset: {
          id: createdDataset._id,
          name: createdDataset.name,
          originalFilename:
            createdDataset.originalFilename,

          columns: createdDataset.columns,

          rowCount: createdDataset.rowCount,
          columnCount: createdDataset.columnCount,

          qualityScore: createdDataset.qualityScore,
          qualityMetrics: createdDataset.qualityMetrics,

          issueSummary: createdDataset.issueSummary,
          outlierSummary: createdDataset.outlierSummary,

          mlReadiness: createdDataset.mlReadiness,

          correctionOpportunities:
            createdDataset.correctionOpportunities,

          status: createdDataset.status,
          profile: createdDataset.profile,

          lastAnalysisAt: createdDataset.lastAnalysisAt
        }
      });
    } catch (error) {
      console.error("CSV upload error:", error);

      if (createdDataset) {
        await Promise.all([
          Dataset.deleteOne({
            _id: createdDataset._id
          }),

          DatasetVersion.deleteMany({
            dataset: createdDataset._id
          })
        ]);
      }

      return res.status(500).json({
        success: false,
        message: "Unable to process the CSV file"
      });
    }
  }
];
