// backend/src/controllers/salesController.js

const { parseQuery } = require("../utils/parseQuery");
const { getSales } = require("../services/salesService");

async function getSalesHandler(req, res) {
  try {
    const queryObject = parseQuery(req.query);
    const result = getSales(queryObject);

    return res.json({
      success: true,
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
      data: result.data,
    });
  } catch (error) {
    console.error("Error in getSalesHandler:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

module.exports = {
  getSalesHandler,
};
