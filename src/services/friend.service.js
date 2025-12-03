const FriendAdapter = require('../adapters/sql/friend.adapter');
const UserAdapter = require('../adapters/user.adapter');

/**
 * Send friend request
 */
const sendFriendRequest = async (requesterId, addresseeId) => {
  if (requesterId === addresseeId) {
    throw new Error('Cannot send friend request to yourself');
  }

  // Check if addressee exists
  const addressee = await UserAdapter.findById(addresseeId);
  if (!addressee) {
    throw new Error('User not found');
  }

  // Check if friendship already exists
  const existing = await FriendAdapter.findByPair(requesterId, addresseeId);
  if (existing) {
    if (existing.status === 'pending') {
      if (existing.requesterId === requesterId) {
        throw new Error('Friend request already sent');
      } else {
        throw new Error('You have a pending friend request from this user');
      }
    } else if (existing.status === 'accepted') {
      throw new Error('Already friends with this user');
    } else if (existing.status === 'blocked') {
      throw new Error('Cannot send friend request to blocked user');
    }
  }

  // Create friend request
  const friendRequest = await FriendAdapter.create({
    requesterId,
    addresseeId,
    status: 'pending'
  });

  return friendRequest;
};

/**
 * Accept friend request
 */
const acceptFriendRequest = async (userId, requestId) => {
  const friendRequest = await FriendAdapter.findById(requestId);
  
  if (!friendRequest) {
    throw new Error('Friend request not found');
  }

  if (friendRequest.addresseeId !== userId) {
    throw new Error('Unauthorized: This friend request is not for you');
  }

  if (friendRequest.status !== 'pending') {
    throw new Error(`Friend request is already ${friendRequest.status}`);
  }

  const updated = await FriendAdapter.updateStatus(requestId, 'accepted');
  return updated;
};

/**
 * Reject friend request
 */
const rejectFriendRequest = async (userId, requestId) => {
  const friendRequest = await FriendAdapter.findById(requestId);
  
  if (!friendRequest) {
    throw new Error('Friend request not found');
  }

  if (friendRequest.addresseeId !== userId) {
    throw new Error('Unauthorized: This friend request is not for you');
  }

  if (friendRequest.status !== 'pending') {
    throw new Error(`Friend request is already ${friendRequest.status}`);
  }

  await FriendAdapter.delete(requestId);
  return { message: 'Friend request rejected' };
};

/**
 * Cancel sent friend request
 */
const cancelFriendRequest = async (userId, requestId) => {
  const friendRequest = await FriendAdapter.findById(requestId);
  
  if (!friendRequest) {
    throw new Error('Friend request not found');
  }

  if (friendRequest.requesterId !== userId) {
    throw new Error('Unauthorized: You did not send this friend request');
  }

  if (friendRequest.status !== 'pending') {
    throw new Error(`Friend request is already ${friendRequest.status}`);
  }

  await FriendAdapter.delete(requestId);
  return { message: 'Friend request cancelled' };
};

/**
 * Remove friend (unfriend)
 */
const removeFriend = async (userId, friendId) => {
  const friend = await FriendAdapter.findByPair(userId, friendId);
  
  if (!friend) {
    throw new Error('Friendship not found');
  }

  if (friend.status !== 'accepted') {
    throw new Error('Users are not friends');
  }

  await FriendAdapter.delete(friend.id);
  return { message: 'Friend removed' };
};

/**
 * Block user
 */
const blockUser = async (userId, targetUserId) => {
  if (userId === targetUserId) {
    throw new Error('Cannot block yourself');
  }

  // Check if relationship exists
  const existing = await FriendAdapter.findByPair(userId, targetUserId);
  
  if (existing) {
    if (existing.status === 'blocked') {
      throw new Error('User is already blocked');
    }
    // Update existing relationship to blocked
    const updated = await FriendAdapter.updateStatus(existing.id, 'blocked');
    return updated;
  } else {
    // Create new blocked relationship
    const blocked = await FriendAdapter.create({
      requesterId: userId,
      addresseeId: targetUserId,
      status: 'blocked'
    });
    return blocked;
  }
};

/**
 * Unblock user
 */
const unblockUser = async (userId, targetUserId) => {
  const relationship = await FriendAdapter.findByPair(userId, targetUserId);
  
  if (!relationship || relationship.status !== 'blocked') {
    throw new Error('User is not blocked');
  }

  // Only the blocker can unblock
  if (relationship.requesterId !== userId) {
    throw new Error('Unauthorized: You did not block this user');
  }

  await FriendAdapter.delete(relationship.id);
  return { message: 'User unblocked' };
};

/**
 * Get pending friend requests (received)
 */
const getPendingRequests = async (userId) => {
  return await FriendAdapter.findPendingRequests(userId);
};

/**
 * Get sent friend requests
 */
const getSentRequests = async (userId) => {
  return await FriendAdapter.findSentRequests(userId);
};

/**
 * Get all friends
 */
const getFriends = async (userId) => {
  return await FriendAdapter.findFriends(userId);
};

/**
 * Check friendship status
 */
const getFriendshipStatus = async (userId, targetUserId) => {
  if (userId === targetUserId) {
    return { status: 'self' };
  }

  const relationship = await FriendAdapter.findByPair(userId, targetUserId);
  
  if (!relationship) {
    return { status: 'none' };
  }

  if (relationship.requesterId === userId) {
    return {
      status: relationship.status,
      isRequester: true
    };
  } else {
    return {
      status: relationship.status,
      isRequester: false
    };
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

