const { sequelize } = require('../config/sequilize');
const { QueryTypes } = require('sequelize');

// Mock events for now; replace with DB when available
const events = [
  {
    id: '1',
    name: 'Tech Summit 2025',
    date: '2025-01-15',
    location: 'San Francisco, CA',
    status: 'upcoming',
    attendees: 342,
    messages: 1847,
    category: 'Technology',
  },
  {
    id: '2',
    name: 'Design Workshop',
    date: '2024-12-20',
    location: 'New York, NY',
    status: 'ongoing',
    attendees: 298,
    messages: 1523,
    category: 'Design',
  },
  {
    id: '3',
    name: 'Product Launch',
    date: '2024-11-30',
    location: 'Austin, TX',
    status: 'completed',
    attendees: 267,
    messages: 1289,
    category: 'Business',
  },
  {
    id: '4',
    name: 'Networking Night',
    date: '2025-02-10',
    location: 'Seattle, WA',
    status: 'upcoming',
    attendees: 234,
    messages: 1056,
    category: 'Networking',
  },
  {
    id: '5',
    name: 'Startup Pitch Day',
    date: '2024-12-15',
    location: 'Boston, MA',
    status: 'ongoing',
    attendees: 189,
    messages: 892,
    category: 'Startup',
  },
];

const listEvents = async () => {
  // If SQL configured, try to fetch from DB first
  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query('SELECT * FROM Events LIMIT 500', { type: QueryTypes.SELECT });
      if (rows && rows.length > 0) {
        return rows;
      }
    } catch (err) {
      // Fall back to mock if table missing or query fails
      console.warn('Events DB fetch failed, using mock:', err.message);
    }
  }
  return events;
};

const getEventById = async (id) => {
  if (!id) return null;

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query('SELECT * FROM Events WHERE id = :id LIMIT 1', {
        type: QueryTypes.SELECT,
        replacements: { id },
      });
      if (rows && rows.length > 0) {
        return rows[0];
      }
    } catch (err) {
      console.warn('Event DB fetch by id failed, using mock:', err.message);
    }
  }

  return events.find((e) => String(e.id) === String(id)) || null;
};

const createEvent = async (payload = {}) => {
  const { name, description, date, time, location, status, category } = payload;

  if (!name) {
    throw new Error('Event name is required');
  }

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const now = new Date();
      // Basic insert, assumes Events table with these columns
      const result = await sequelize.query(
        `INSERT INTO Events (name, description, date, time, location, status, category, createdAt, updatedAt)
         VALUES (:name, :description, :date, :time, :location, :status, :category, :createdAt, :updatedAt)`,
        {
          type: QueryTypes.INSERT,
          replacements: {
            name,
            description: description || null,
            date: date || null,
            time: time || null,
            location: location || null,
            status: status || 'upcoming',
            category: category || null,
            createdAt: now,
            updatedAt: now,
          },
        }
      );

      const insertedId = Array.isArray(result) ? result[0] : null;
      // Try to read back newly created row if id available
      if (insertedId) {
        const rows = await sequelize.query('SELECT * FROM Events WHERE id = :id LIMIT 1', {
          type: QueryTypes.SELECT,
          replacements: { id: insertedId },
        });
        if (rows && rows.length > 0) {
          return rows[0];
        }
      }

      // Fallback: return minimal object
      return {
        id: insertedId,
        name,
        description: description || null,
        date,
        time: time || null,
        location,
        status: status || 'upcoming',
        category,
      };
    } catch (err) {
      console.warn('Event DB create failed, using mock:', err.message);
    }
  }

  // Mock fallback: push into in-memory array
  const newEvent = {
    id: String(Date.now()),
    name,
    description: description || null,
    date: date || null,
    time: time || null,
    location: location || null,
    status: status || 'upcoming',
    attendees: 0,
    messages: 0,
    category: category || null,
  };
  events.push(newEvent);
  return newEvent;
};

const getUpcomingEvents = async (limit = 5) => {
  const max = Math.min(parseInt(limit || 5, 10), 20);

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query(
        `SELECT * FROM Events
         WHERE date IS NOT NULL AND date >= CURDATE()
         ORDER BY date ASC, time ASC
         LIMIT :limit`,
        {
          type: QueryTypes.SELECT,
          replacements: { limit: max },
        }
      );
      if (rows && rows.length > 0) {
        return rows;
      }
    } catch (err) {
      console.warn('Upcoming Events DB fetch failed, using mock:', err.message);
    }
  }

  // Mock fallback: filter by date >= today
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events
    .filter((e) => {
      if (!e.date) return false;
      try {
        const d = new Date(e.date);
        return d.toISOString().slice(0, 10) >= today;
      } catch {
        return false;
      }
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, max);

  return upcoming;
};

module.exports = {
  listEvents,
  getEventById,
  createEvent,
  getUpcomingEvents,
};

