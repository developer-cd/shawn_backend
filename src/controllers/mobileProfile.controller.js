const profileService = require('../services/profile.service');
const AppError = require('../utils/AppError');

// GET /api/mobile/profile/summary
const getSummary = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const summary = await profileService.getProfileSummary(userId);
    res.json({
      success: true,
      data: summary,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

module.exports = {
  getSummary,
};


