const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { validateRegister, validateLogin, validateSocialLogin } = require('../middlewares/validation.middleware');

// Public routes
router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);
router.post('/login/email', validateLogin, authController.loginWithEmail);
router.post('/login/phone', validateLogin, authController.loginWithPhone);
router.post('/refresh', authController.refresh);
router.post('/social', validateSocialLogin, authController.socialLogin);

// Protected routes - require authentication
router.post('/social/link', authenticate, authController.linkSocialProvider);
router.post('/social/unlink', authenticate, authController.unlinkSocialProvider);

module.exports = router;
