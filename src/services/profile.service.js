const UserAdapter = require('../adapters/user.adapter');
const friendService = require('./friend.service');
const availabilityService = require('./availability.service');
const eventInviteService = require('./eventInvite.service');

const getProfileSummary = async (userId) => {
  if (!userId) throw new Error('User ID is required');

  const user = await UserAdapter.findById(userId);

  const [friends, freeDaysCount, invites] = await Promise.all([
    friendService.getFriends(userId),
    availabilityService.getFutureAvailabilityCount(userId),
    eventInviteService.getInvitesForUser(userId),
  ]);

  const safeUser = user
    ? {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
      }
    : null;

  return {
    user: safeUser,
    friendsCount: friends.length,
    eventsCount: invites.length, // events user is invited to (or adjust when hostId is added)
    freeDaysCount,
  };
};

module.exports = {
  getProfileSummary,
};


