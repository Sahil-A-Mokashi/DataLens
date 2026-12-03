const Dataset = require("../../models/Dataset");

exports.getDatasets = async (req, res) => {
  try {
    const page = Math.max(
      1,
      parseInt(req.query.page, 10) || 1
    );

    const limit = Math.min(
      50,
      Math.max(
        1,
        parseInt(req.query.limit, 10) || 10
      )
    );

    const dateField =
      req.query.dateField === "analysed"
        ? "lastAnalysisAt"
        : "createdAt";

    const sortOrder =
      req.query.sortOrder === "oldest" ? 1 : -1;

    const filter = {
      owner: req.user._id
    };

    const dateFrom = req.query.dateFrom
      ? new Date(req.query.dateFrom)
      : null;

    const dateTo = req.query.dateTo
      ? new Date(req.query.dateTo)
      : null;

    if (
      dateFrom &&
      Number.isNaN(dateFrom.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid start date"
      });
    }

    if (
      dateTo &&
      Number.isNaN(dateTo.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid end date"
      });
    }

    if (dateFrom || dateTo) {
      filter[dateField] = {};

      if (dateFrom) {
        filter[dateField].$gte = dateFrom;
      }

      if (dateTo) {
        dateTo.setHours(23, 59, 59, 999);
        filter[dateField].$lte = dateTo;
      }
    }

    const total = await Dataset.countDocuments(filter);

    const datasets = await Dataset.find(filter)
      .select("-records")
      .sort({
        [dateField]: sortOrder,
        _id: sortOrder
      })
      .skip((page - 1) * limit)
      .limit(limit);

    return res.status(200).json({
      success: true,

      count: datasets.length,
      datasets,

      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),

        hasNextPage: page * limit < total,
        hasPreviousPage: page > 1
      },

      filters: {
        dateField:
          req.query.dateField === "analysed"
            ? "analysed"
            : "uploaded",

        dateFrom: req.query.dateFrom || null,
        dateTo: req.query.dateTo || null,

        sortOrder:
          sortOrder === 1 ? "oldest" : "recent"
      }
    });
  } catch (error) {
    console.error(
      "Dataset retrieval error:",
      error.message
    );

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve datasets"
    });
  }
};
