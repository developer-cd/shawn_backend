const { sequelize } = require('../config/sequilize');
const { QueryTypes } = require('sequelize');

// Mock messages for now; replace with DB when available
const messages = [
  {
    id: '1',
    user: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    event: 'Tech Summit 2025',
    message: 'Looking forward to the keynote speech tomorrow!',
    timestamp: '2024-12-01 10:30 AM',
    flagged: false,
  },
  {
    id: '2',
    user: 'Mike Chen',
    email: 'mike.chen@example.com',
    event: 'Design Workshop',
    message: 'This is spam content that violates community guidelines.',
    timestamp: '2024-12-01 10:45 AM',
    flagged: true,
  },
  {
    id: '3',
    user: 'Emma Davis',
    email: 'emma.d@example.com',
    event: 'Product Launch',
    message: 'Great session on AI trends! Anyone have the presentation slides?',
    timestamp: '2024-12-01 11:20 AM',
    flagged: false,
  },
  {
    id: '4',
    user: 'James Wilson',
    email: 'j.wilson@example.com',
    event: 'Networking Night',
    message: 'Inappropriate content here that should be removed.',
    timestamp: '2024-12-01 11:35 AM',
    flagged: true,
  },
  {
    id: '5',
    user: 'Lisa Martinez',
    email: 'lisa.m@example.com',
    event: 'Startup Pitch Day',
    message: 'Thanks for organizing this amazing event! Met so many interesting people.',
    timestamp: '2024-12-01 12:00 PM',
    flagged: false,
  },
  {
    id: '6',
    user: 'David Lee',
    email: 'david.lee@example.com',
    event: 'Tech Summit 2025',
    message: 'Where can I find the workshop materials?',
    timestamp: '2024-12-01 12:15 PM',
    flagged: false,
  },
];

const listMessages = async () => {
  // If SQL configured, try to fetch from DB first
  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query('SELECT * FROM Messages LIMIT 500', { type: QueryTypes.SELECT });
      if (rows && rows.length > 0) {
        return rows;
      }
    } catch (err) {
      // Fall back to mock if table missing or query fails
      console.warn('Messages DB fetch failed, using mock:', err.message);
    }
  }
  return messages;
};

const listMessagesByEvent = async (eventId) => {
  if (!eventId) return [];

  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      const rows = await sequelize.query(
        'SELECT * FROM Messages WHERE eventId = :eventId ORDER BY createdAt DESC LIMIT 200',
        {
          type: QueryTypes.SELECT,
          replacements: { eventId },
        }
      );
      if (rows && rows.length > 0) {
        return rows;
      }
    } catch (err) {
      console.warn('Messages DB fetch by event failed, using mock:', err.message);
    }
  }

  // Mock fallback: match either by event id or event name
  return messages.filter(
    (m) =>
      String(m.eventId || m.event || '').toLowerCase() === String(eventId).toLowerCase()
  );
};

module.exports = {
  listMessages,
  listMessagesByEvent,
};

