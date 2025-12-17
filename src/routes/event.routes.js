const express = require('express');
const router = express.Router();
const eventController = require('../controllers/event.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { permit } = require('../middlewares/role.middleware');

// List events (admin-only for dashboard)
router.get('/list', authenticate, permit('admin'), eventController.list);

module.exports = router;

