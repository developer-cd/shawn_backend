const express = require('express');
const router = express.Router();
const messageController = require('../controllers/message.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { permit } = require('../middlewares/role.middleware');

// List messages (admin-only for dashboard)
router.get('/list', authenticate, permit('admin'), messageController.list);

module.exports = router;

