const notificationService = require('../services/notification.service');
const AppError = require('../utils/AppError');

// GET /api/mobile/notifications
const getNotifications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const items = await notificationService.getNotifications(userId);
    res.json({
      success: true,
      data: items,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

module.exports = {
  getNotifications,
};


