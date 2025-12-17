const friendService = require('./friend.service');
const availabilityService = require('./availability.service');
const eventInviteService = require('./eventInvite.service');

const getNotifications = async (userId) => {
  const notifications = [];
  const now = new Date();

  // 1) New friend requests
  const pending = await friendService.getPendingRequests(userId);
  for (const req of pending) {
    const from = req.requester || {};
    notifications.push({
      id: `fr_${req.id}`,
      type: 'friend_request',
      title: 'New Friend Request',
      message: `${from.name || 'Someone'} sent you a friend request`,
      createdAt: req.createdAt || req.updatedAt || now,
      data: {
        requestId: req.id,
        fromUserId: from.id,
        fromName: from.name,
      },
      actions: {
        primary: { label: 'Accept', action: 'accept_friend_request' },
        secondary: { label: 'Decline', action: 'reject_friend_request' },
      },
    });
  }

  // 2) Event invitations
  const invites = await eventInviteService.getInvitesForUser(userId);
  for (const inv of invites) {
    notifications.push({
      id: `inv_${inv.eventId}_${inv.userId}`,
      type: 'event_invitation',
      title: 'Event Invitation',
      message: `You are invited to "${inv.eventName || 'an event'}"`,
      createdAt: inv.createdAt || now,
      data: {
        eventId: inv.eventId,
        status: inv.status,
        date: inv.date,
        time: inv.time,
        location: inv.location,
      },
      actions: {
        primary: { label: 'Accept', action: 'accept_event_invite' },
        secondary: { label: 'Decline', action: 'decline_event_invite' },
      },
    });
  }

  // 3) Mutual free time for today (very simple detection)
  const today = new Date().toISOString().slice(0, 10);
  let myAvail = null;
  try {
    myAvail = await availabilityService.getAvailabilityForDate(userId, today);
  } catch {
    myAvail = null;
  }

  if (myAvail && myAvail.slot) {
    const friends = await friendService.getFriends(userId);
    for (const fr of friends) {
      const friendUser = fr.friend || fr;
      if (!friendUser || !friendUser.id) continue;

      let frAvail;
      try {
        frAvail = await availabilityService.getAvailabilityForDate(friendUser.id, today);
      } catch {
        frAvail = null;
      }
      if (!frAvail || !frAvail.slot) continue;

      if (String(frAvail.slot).toLowerCase() === String(myAvail.slot).toLowerCase()) {
        const slot = String(myAvail.slot).toLowerCase();
        let whenLabel = 'this time';
        if (slot === 'morning') whenLabel = 'this morning';
        else if (slot === 'afternoon') whenLabel = 'this afternoon';
        else if (slot === 'evening') whenLabel = 'this evening';

        notifications.push({
          id: `mutual_${friendUser.id}_${today}_${slot}`,
          type: 'mutual_free_time',
          title: 'Mutual Free Time',
          message: `You and ${friendUser.name || 'your friend'} are both free ${whenLabel}`,
          createdAt: now,
          data: {
            friendId: friendUser.id,
            friendName: friendUser.name,
            date: today,
            slot,
          },
          actions: {
            primary: { label: 'Create Event', action: 'create_event_with_friend' },
          },
        });
      }
    }
  }

  // Sort newest first
  notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return notifications;
};

module.exports = {
  getNotifications,
};


