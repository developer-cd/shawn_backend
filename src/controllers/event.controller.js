const eventService = require('../services/event.service');
const AppError = require('../utils/AppError');

const list = async (req, res, next) => {
  try {
    const data = await eventService.listEvents();
    res.json({ success: true, data });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

module.exports = {
  list,
};

