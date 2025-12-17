const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { permit } = require('../middlewares/role.middleware');

// Admin-only analytics
router.get('/', authenticate, permit('admin'), analyticsController.getAnalytics);

module.exports = router;

