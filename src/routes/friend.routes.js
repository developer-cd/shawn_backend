const express = require('express');
const router = express.Router();
const friendController = require('../controllers/friend.controller');
const { authenticate } = require('../middlewares/auth.middleware');

// All friend routes require authentication
router.use(authenticate);

// Friend requests
router.post('/request', friendController.sendFriendRequest);
router.post('/request/:requestId/accept', friendController.acceptFriendRequest);
router.post('/request/:requestId/reject', friendController.rejectFriendRequest);
router.delete('/request/:requestId', friendController.cancelFriendRequest);

// Friends management
router.get('/pending', friendController.getPendingRequests);
router.get('/sent', friendController.getSentRequests);
router.get('/list', friendController.getFriends);
router.get('/status/:targetUserId', friendController.getFriendshipStatus);
router.delete('/:friendId', friendController.removeFriend);

// Block/unblock
router.post('/block', friendController.blockUser);
router.delete('/block/:targetUserId', friendController.unblockUser);

module.exports = router;

