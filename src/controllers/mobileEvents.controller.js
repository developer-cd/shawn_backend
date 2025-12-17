const eventService = require('../services/event.service');
const messageService = require('../services/message.service');
const eventInviteService = require('../services/eventInvite.service');
const AppError = require('../utils/AppError');

// GET /api/mobile/events?status=&category=&q=
const listEvents = async (req, res, next) => {
  try {
    const { status, category, q } = req.query;
    const all = await eventService.listEvents();

    const filtered = all.filter((e) => {
      let ok = true;
      if (status) {
        ok = ok && String(e.status || '').toLowerCase() === String(status).toLowerCase();
      }
      if (category) {
        ok = ok && String(e.category || '').toLowerCase() === String(category).toLowerCase();
      }
      if (q) {
        const query = String(q).toLowerCase();
        ok =
          ok &&
          (String(e.name || '').toLowerCase().includes(query) ||
            String(e.location || '').toLowerCase().includes(query));
      }
      return ok;
    });

    res.json({
      success: true,
      data: filtered,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

// GET /api/mobile/events/:id
const getEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await eventService.getEventById(id);
    if (!event) {
      return next(new AppError('Event not found', 404));
    }
    res.json({
      success: true,
      data: event,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

// GET /api/mobile/events/upcoming?limit=2
const getUpcomingEvents = async (req, res, next) => {
  try {
    const { limit } = req.query;
    const num = parseInt(limit || '5', 10);
    const events = await eventService.getUpcomingEvents(num);
    res.json({
      success: true,
      data: events,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

// GET /api/mobile/events/:id/messages
const getEventMessages = async (req, res, next) => {
  try {
    const { id } = req.params;
    const msgs = await messageService.listMessagesByEvent(id);
    res.json({
      success: true,
      data: msgs,
    });
  } catch (err) {
    next(new AppError(err.message, 500));
  }
};

// POST /api/mobile/events
const createEvent = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const {
      name,
      description,
      location,
      date,
      time,
      status,
      category,
      invitedFriendIds = [],
    } = req.body;

    const created = await eventService.createEvent({
      name,
      description,
      date,
      time,
      location,
      status,
      category,
    });

    // Create invites (best-effort; don't fail event creation if this fails)
    try {
      if (created && created.id && Array.isArray(invitedFriendIds) && invitedFriendIds.length > 0) {
        await eventInviteService.createInvites(created.id, invitedFriendIds);
      }
    } catch (inviteErr) {
      console.warn('Failed to create event invites:', inviteErr.message);
    }

    res.status(201).json({
      success: true,
      data: created,
    });
  } catch (err) {
    next(new AppError(err.message, 400));
  }
};

module.exports = {
  listEvents,
  getEvent,
  getEventMessages,
  createEvent,
  getUpcomingEvents,
};



