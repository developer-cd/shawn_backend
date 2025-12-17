const analyticsService = require('../services/analytics.service');
const AppError = require('../utils/AppError');

const getAnalytics = async (req, res, next) => {
  try {
    const data = await analyticsService.fetchAnalytics();
    res.json({ success: true, data });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

module.exports = {
  getAnalytics,
};

