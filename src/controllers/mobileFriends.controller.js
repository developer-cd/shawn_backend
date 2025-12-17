const friendService = require('../services/friend.service');
const availabilityService = require('../services/availability.service');
const AppError = require('../utils/AppError');

// GET /api/mobile/friends
// Full friends list for "Manage Friends" screen
const listFriends = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const friends = await friendService.getFriends(userId);
    res.json({
      success: true,
      data: friends.map((fr) => ({
        id: fr.friend?.id || fr.id,
        name: fr.friend?.name || fr.name,
        email: fr.friend?.email || fr.email,
        avatar: fr.friend?.avatar || fr.avatar,
        bio: fr.friend?.bio || fr.bio,
        status: fr.status || 'accepted',
      })),
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

// GET /api/mobile/friends/available
// Returns friends who have availability set for today, with label "Free Now" / "Free 6 PM" / etc.
const getAvailableFriends = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // 1) Get all accepted friends with basic profile
    const friends = await friendService.getFriends(userId);

    if (!friends || friends.length === 0) {
      return res.json({ success: true, data: [] });
    }

    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const nowHour = new Date().getHours();

    const results = [];

    for (const fr of friends) {
      const friendUser = fr.friend || fr; // friendService already attaches .friend
      if (!friendUser || !friendUser.id) continue;

      let availability;
      try {
        availability = await availabilityService.getAvailabilityForDate(friendUser.id, today);
      } catch {
        availability = null;
      }
      if (!availability || !availability.slot) continue;

      const slot = String(availability.slot).toLowerCase();

      // Simple mapping slot -> representative time
      let timeLabel = '';
      if (slot === 'morning') timeLabel = 'Free 9 AM';
      else if (slot === 'afternoon') timeLabel = 'Free 6 PM';
      else if (slot === 'evening') timeLabel = 'Free 8 PM';

      // Decide if it's "now" according to current hour
      let isNow = false;
      if (slot === 'morning' && nowHour >= 6 && nowHour < 12) isNow = true;
      if (slot === 'afternoon' && nowHour >= 12 && nowHour < 18) isNow = true;
      if (slot === 'evening' && nowHour >= 18 && nowHour < 23) isNow = true;

      results.push({
        id: friendUser.id,
        name: friendUser.name,
        email: friendUser.email,
        avatar: friendUser.avatar,
        slot,
        label: isNow ? 'Free Now' : timeLabel || 'Free Later',
        isNow,
      });
    }

    res.json({
      success: true,
      data: results,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

module.exports = {
  listFriends,
  getAvailableFriends,
};

