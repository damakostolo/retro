const asyncHandler = require('../utils/async-handler');
const { getDashboardStats } = require('../services/dashboard.service');

const getStats = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats();
  res.json(stats);
});

module.exports = { getStats };
