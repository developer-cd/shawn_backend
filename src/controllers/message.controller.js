const messageService = require('../services/message.service');
const AppError = require('../utils/AppError');

const list = async (req, res, next) => {
  try {
    const data = await messageService.listMessages();
    res.json({ success: true, data });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

module.exports = {
  list,
};

