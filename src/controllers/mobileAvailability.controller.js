const availabilityService = require('../services/availability.service');
const AppError = require('../utils/AppError');

// POST /api/mobile/availability
// Body: { date: '2025-02-10', slot: 'morning' | 'afternoon' | 'evening' }
const updateAvailability = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { date, slot } = req.body;
    const record = await availabilityService.setAvailability(userId, date, slot);
    res.json({
      success: true,
      data: record,
    });
  } catch (err) {
    next(new AppError(err.message, 400));
  }
};

// GET /api/mobile/availability?date=2025-02-10
const getAvailability = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { date } = req.query;
    const record = await availabilityService.getAvailabilityForDate(userId, date);
    res.json({
      success: true,
      data: record,
    });
  } catch (err) {
    next(new AppError(err.message, 400));
  }
};

module.exports = {
  updateAvailability,
  getAvailability,
};


