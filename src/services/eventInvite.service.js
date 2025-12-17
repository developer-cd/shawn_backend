const { sequelize } = require('../config/sequilize');
const { QueryTypes } = require('sequelize');
const eventService = require('./event.service');

// In-memory fallback
// Shape: { eventId: [{ eventId, userId, status, createdAt }] }
const inviteStore = {};

const createInvites = async (eventId, userIds = []) => {
  const cleanEventId = String(eventId || '').trim();
  if (!cleanEventId || !Array.isArray(userIds) || userIds.length === 0) {
    return [];
  }

  const rowsToInsert = userIds
    .map((id) => String(id || '').trim())
    .filter(Boolean)
    .map((userId) => ({ eventId: cleanEventId, userId, status: 'pending' }));

  if (rowsToInsert.length === 0) return [];

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const now = new Date();
      // Assumes MySQL table EventInvites(eventId, userId, status, createdAt, updatedAt)
      // Simple multi-row insert
      const valuesSql = rowsToInsert
        .map(
          (_, idx) =>
            `(:eventId${idx}, :userId${idx}, 'pending', :createdAt, :updatedAt)`
        )
        .join(', ');

      const replacements = rowsToInsert.reduce(
        (acc, row, idx) => {
          acc[`eventId${idx}`] = row.eventId;
          acc[`userId${idx}`] = row.userId;
          return acc;
        },
        { createdAt: now, updatedAt: now }
      );

      await sequelize.query(
        `INSERT INTO EventInvites (eventId, userId, status, createdAt, updatedAt)
         VALUES ${valuesSql}`,
        {
          type: QueryTypes.INSERT,
          replacements,
        }
      );

      // For now just return the same data
      return rowsToInsert;
    } catch (err) {
      console.warn('EventInvites DB insert failed, using in-memory store:', err.message);
    }
  }

  // In-memory fallback
  if (!inviteStore[cleanEventId]) {
    inviteStore[cleanEventId] = [];
  }
  inviteStore[cleanEventId].push(...rowsToInsert);

  return rowsToInsert;
};

const getInvitesForUser = async (userId) => {
  if (!userId) return [];

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query(
        `SELECT ei.eventId, ei.userId, ei.status, ei.createdAt, e.name as eventName, e.date, e.time, e.location
         FROM EventInvites ei
         JOIN Events e ON e.id = ei.eventId
         WHERE ei.userId = :userId
         ORDER BY ei.createdAt DESC
         LIMIT 20`,
        {
          type: QueryTypes.SELECT,
          replacements: { userId },
        }
      );
      if (rows && rows.length > 0) {
        return rows;
      }
    } catch (err) {
      console.warn('EventInvites DB fetch failed, using in-memory store:', err.message);
    }
  }

  // In-memory fallback
  const all = [];
  Object.entries(inviteStore).forEach(([eventId, list]) => {
    for (const rec of list) {
      if (String(rec.userId) === String(userId)) {
        all.push(rec);
      }
    }
  });

  // Enrich with event name from mock events if possible
  const enriched = [];
  for (const rec of all) {
    const event = await eventService.getEventById(rec.eventId);
    enriched.push({
      ...rec,
      eventName: event?.name || undefined,
      date: event?.date,
      time: event?.time,
      location: event?.location,
    });
  }

  return enriched;
};

module.exports = {
  createInvites,
  getInvitesForUser,
};

