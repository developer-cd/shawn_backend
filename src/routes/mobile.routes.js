const express = require('express');
const router = express.Router();

const mobileAuthController = require('../controllers/mobileAuth.controller');
const mobileEventsController = require('../controllers/mobileEvents.controller');
const mobileAvailabilityController = require('../controllers/mobileAvailability.controller');
const mobileFriendsController = require('../controllers/mobileFriends.controller');
const mobileNotificationsController = require('../controllers/mobileNotifications.controller');
const mobileProfileController = require('../controllers/mobileProfile.controller');
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');

// Auth (no admin role required)
router.post('/auth/register', mobileAuthController.register);
router.post('/auth/login', mobileAuthController.login);
router.post('/auth/refresh', mobileAuthController.refresh);

// Current user profile (no admin role required)
router.get('/me', authenticate, userController.getMe);
router.get('/profile/summary', authenticate, mobileProfileController.getSummary);

// Events feed + detail + messages + create
router.get('/events', authenticate, mobileEventsController.listEvents);
router.get('/events/upcoming', authenticate, mobileEventsController.getUpcomingEvents);
router.get('/events/:id', authenticate, mobileEventsController.getEvent);
router.get('/events/:id/messages', authenticate, mobileEventsController.getEventMessages);
router.post('/events', authenticate, mobileEventsController.createEvent);

// Availability (calendar + slot selection)
router.post('/availability', authenticate, mobileAvailabilityController.updateAvailability);
router.get('/availability', authenticate, mobileAvailabilityController.getAvailability);

// Friends (manage friends + home card)
router.get('/friends', authenticate, mobileFriendsController.listFriends);
router.get('/friends/available', authenticate, mobileFriendsController.getAvailableFriends);

// Notifications tab
router.get('/notifications', authenticate, mobileNotificationsController.getNotifications);

module.exports = router;


