const { sequelize } = require('../config/sequilize');
const { QueryTypes } = require('sequelize');

// In-memory fallback store: { userId: { '2025-02-10': 'morning' } }
const availabilityStore = {};

const normalizeDate = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return null;
  // Format YYYY-MM-DD
  return d.toISOString().slice(0, 10);
};

const setAvailability = async (userId, date, slot) => {
  if (!userId) throw new Error('User ID is required');
  const normalizedDate = normalizeDate(date);
  if (!normalizedDate) throw new Error('Valid date is required');

  const normalizedSlot = String(slot || '').toLowerCase();
  if (!['morning', 'afternoon', 'evening'].includes(normalizedSlot)) {
    throw new Error('Slot must be one of: morning, afternoon, evening');
  }

  const now = new Date();

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      // Assumes MySQL table `Availabilities` with unique key (userId, date)
      await sequelize.query(
        `INSERT INTO Availabilities (userId, date, slot, status, createdAt, updatedAt)
         VALUES (:userId, :date, :slot, 'available', :createdAt, :updatedAt)
         ON DUPLICATE KEY UPDATE slot = VALUES(slot), status = 'available', updatedAt = VALUES(updatedAt)`,
        {
          type: QueryTypes.INSERT,
          replacements: {
            userId,
            date: normalizedDate,
            slot: normalizedSlot,
            createdAt: now,
            updatedAt: now,
          },
        }
      );

      const rows = await sequelize.query(
        `SELECT userId, date, slot, status FROM Availabilities
         WHERE userId = :userId AND date = :date LIMIT 1`,
        {
          type: QueryTypes.SELECT,
          replacements: { userId, date: normalizedDate },
        }
      );

      if (rows && rows.length > 0) {
        return rows[0];
      }
    } catch (err) {
      console.warn('Availability DB set failed, using in-memory store:', err.message);
    }
  }

  // In-memory fallback
  if (!availabilityStore[userId]) {
    availabilityStore[userId] = {};
  }
  availabilityStore[userId][normalizedDate] = normalizedSlot;

  return {
    userId,
    date: normalizedDate,
    slot: normalizedSlot,
    status: 'available',
  };
};

const getAvailabilityForDate = async (userId, date) => {
  if (!userId) throw new Error('User ID is required');
  const normalizedDate = normalizeDate(date);
  if (!normalizedDate) throw new Error('Valid date is required');

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query(
        `SELECT userId, date, slot, status FROM Availabilities
         WHERE userId = :userId AND date = :date LIMIT 1`,
        {
          type: QueryTypes.SELECT,
          replacements: { userId, date: normalizedDate },
        }
      );
      if (rows && rows.length > 0) {
        return rows[0];
      }
    } catch (err) {
      console.warn('Availability DB fetch failed, using in-memory store:', err.message);
    }
  }

  const userStore = availabilityStore[userId] || {};
  const slot = userStore[normalizedDate] || null;
  if (!slot) return null;

  return {
    userId,
    date: normalizedDate,
    slot,
    status: 'available',
  };
};

const getFutureAvailabilityCount = async (userId, fromDate) => {
  if (!userId) throw new Error('User ID is required');
  const startDate = normalizeDate(fromDate || new Date().toISOString().slice(0, 10));
  if (!startDate) throw new Error('Valid fromDate is required');

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query(
        `SELECT COUNT(DISTINCT date) as cnt
         FROM Availabilities
         WHERE userId = :userId AND date >= :date AND status = 'available'`,
        {
          type: QueryTypes.SELECT,
          replacements: { userId, date: startDate },
        }
      );
      if (rows && rows.length > 0) {
        return Number(rows[0].cnt || 0);
      }
    } catch (err) {
      console.warn('Availability DB future count failed, using in-memory store:', err.message);
    }
  }

  // In-memory fallback
  const userStore = availabilityStore[userId] || {};
  const dates = Object.keys(userStore).filter((d) => d >= startDate && !!userStore[d]);
  // unique count of dates
  return new Set(dates).size;
};

module.exports = {
  setAvailability,
  getAvailabilityForDate,
  getFutureAvailabilityCount,
};


