const friendService = require('../services/friend.service');

/**
 * Send friend request
 */
const sendFriendRequest = async (req, res, next) => {
  try {
    const requesterId = req.user.id;
    const { addresseeId } = req.body;

    if (!addresseeId) {
      return res.status(400).json({ message: 'addresseeId is required' });
    }

    const friendRequest = await friendService.sendFriendRequest(requesterId, addresseeId);
    res.status(201).json({ 
      message: 'Friend request sent successfully',
      friendRequest 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Accept friend request
 */
const acceptFriendRequest = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { requestId } = req.params;

    const friendRequest = await friendService.acceptFriendRequest(userId, requestId);
    res.json({ 
      message: 'Friend request accepted',
      friendRequest 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Reject friend request
 */
const rejectFriendRequest = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { requestId } = req.params;

    const result = await friendService.rejectFriendRequest(userId, requestId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * Cancel sent friend request
 */
const cancelFriendRequest = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { requestId } = req.params;

    const result = await friendService.cancelFriendRequest(userId, requestId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * Remove friend (unfriend)
 */
const removeFriend = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { friendId } = req.params;

    const result = await friendService.removeFriend(userId, friendId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * Block user
 */
const blockUser = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { targetUserId } = req.body;

    if (!targetUserId) {
      return res.status(400).json({ message: 'targetUserId is required' });
    }

    const result = await friendService.blockUser(userId, targetUserId);
    res.json({ 
      message: 'User blocked successfully',
      relationship: result 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Unblock user
 */
const unblockUser = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { targetUserId } = req.params;

    const result = await friendService.unblockUser(userId, targetUserId);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * Get pending friend requests (received)
 */
const getPendingRequests = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const requests = await friendService.getPendingRequests(userId);
    res.json({ 
      count: requests.length,
      requests 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get sent friend requests
 */
const getSentRequests = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const requests = await friendService.getSentRequests(userId);
    res.json({ 
      count: requests.length,
      requests 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get all friends
 */
const getFriends = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const friends = await friendService.getFriends(userId);
    res.json({ 
      count: friends.length,
      friends 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get friendship status with a user
 */
const getFriendshipStatus = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { targetUserId } = req.params;

    const status = await friendService.getFriendshipStatus(userId, targetUserId);
    res.json(status);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  sendFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  cancelFriendRequest,
  removeFriend,
  blockUser,
  unblockUser,
  getPendingRequests,
  getSentRequests,
  getFriends,
  getFriendshipStatus
};

