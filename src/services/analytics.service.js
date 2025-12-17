const { sequelize } = require('../config/sequilize');
const { QueryTypes } = require('sequelize');

// Mock fallback data (current UI defaults)
const mockAnalytics = {
  dailyActiveUsers: [
    { date: 'Nov 25', users: 4200 },
    { date: 'Nov 26', users: 4500 },
    { date: 'Nov 27', users: 4300 },
    { date: 'Nov 28', users: 4800 },
    { date: 'Nov 29', users: 5100 },
    { date: 'Nov 30', users: 5400 },
    { date: 'Dec 1', users: 5800 },
  ],
  eventCreationFrequency: [
    { month: 'Jul', events: 45 },
    { month: 'Aug', events: 52 },
    { month: 'Sep', events: 61 },
    { month: 'Oct', events: 78 },
    { month: 'Nov', events: 89 },
    { month: 'Dec', events: 94 },
  ],
  messageActivityTrends: [
    { date: 'Nov 25', messages: 8400, users: 2100 },
    { date: 'Nov 26', messages: 9200, users: 2300 },
    { date: 'Nov 27', messages: 8800, users: 2200 },
    { date: 'Nov 28', messages: 10500, users: 2600 },
    { date: 'Nov 29', messages: 11200, users: 2800 },
    { date: 'Nov 30', messages: 12800, users: 3200 },
    { date: 'Dec 1', messages: 14200, users: 3600 },
  ],
  topCategories: [
    { category: 'Technology', events: 234, color: '#3b82f6' },
    { category: 'Design', events: 189, color: '#8b5cf6' },
    { category: 'Business', events: 156, color: '#10b981' },
    { category: 'Networking', events: 134, color: '#f59e0b' },
    { category: 'Startup', events: 112, color: '#ef4444' },
  ],
  metrics: {
    avgDailyUsers: 4857,
    eventsThisMonth: 94,
    messagesToday: 12400,
    activeSessions: 3120,
    dauChange: '+12.5%',
    eventsChange: '+18.7%',
    messagesChange: '+9.3%',
    sessionsChange: '+6.4%',
  },
};

const fetchAnalytics = async () => {
  // If SQL configured, try to fetch aggregates
  if ((process.env.DB_TYPE || '').toLowerCase() === 'sql') {
    try {
      // Daily active users from Messages table by date (assumes createdAt, userId)
      const dailyActiveUsers = await sequelize.query(
        `SELECT DATE(createdAt) as date, COUNT(DISTINCT userId) as users
         FROM Messages
         WHERE createdAt >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
         GROUP BY DATE(createdAt)
         ORDER BY DATE(createdAt)`,
        { type: QueryTypes.SELECT }
      );

      // Event creation frequency by month (last 6 months)
      const eventCreationFrequency = await sequelize.query(
        `SELECT DATE_FORMAT(createdAt, '%b') as month, COUNT(*) as events
         FROM Events
         WHERE createdAt >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
         GROUP BY DATE_FORMAT(createdAt, '%Y-%m')
         ORDER BY MIN(createdAt)
         LIMIT 6`,
        { type: QueryTypes.SELECT }
      );

      // Message activity trends (messages per day, unique users)
      const messageActivityTrends = await sequelize.query(
        `SELECT DATE(createdAt) as date,
                COUNT(*) as messages,
                COUNT(DISTINCT userId) as users
         FROM Messages
         WHERE createdAt >= DATE_SUB(CURDATE(), INTERVAL 14 DAY)
         GROUP BY DATE(createdAt)
         ORDER BY DATE(createdAt)`,
        { type: QueryTypes.SELECT }
      );

      // Top categories from Events table (assumes category column)
      const topCategories = await sequelize.query(
        `SELECT category as category, COUNT(*) as events
         FROM Events
         GROUP BY category
         ORDER BY events DESC
         LIMIT 5`,
        { type: QueryTypes.SELECT }
      );

      // Metrics
      const [userCountRes] = await sequelize.query(`SELECT COUNT(*) as total FROM Users`, { type: QueryTypes.SELECT });
      const [eventCountRes] = await sequelize.query(`SELECT COUNT(*) as total FROM Events`, { type: QueryTypes.SELECT });
      const [messageCountRes] = await sequelize.query(`SELECT COUNT(*) as total FROM Messages`, { type: QueryTypes.SELECT });

      const metrics = {
        avgDailyUsers: dailyActiveUsers?.length
          ? Math.round(dailyActiveUsers.reduce((sum, r) => sum + Number(r.users || 0), 0) / dailyActiveUsers.length)
          : mockAnalytics.metrics.avgDailyUsers,
        eventsThisMonth: eventCountRes?.total || mockAnalytics.metrics.eventsThisMonth,
        messagesToday: messageCountRes?.total || mockAnalytics.metrics.messagesToday,
        activeSessions: userCountRes?.total || mockAnalytics.metrics.activeSessions,
        // Changes are placeholder since we lack historical baselines
        dauChange: mockAnalytics.metrics.dauChange,
        eventsChange: mockAnalytics.metrics.eventsChange,
        messagesChange: mockAnalytics.metrics.messagesChange,
        sessionsChange: mockAnalytics.metrics.sessionsChange,
      };

      const result = {
        dailyActiveUsers: dailyActiveUsers?.length ? dailyActiveUsers : mockAnalytics.dailyActiveUsers,
        eventCreationFrequency: eventCreationFrequency?.length
          ? eventCreationFrequency
          : mockAnalytics.eventCreationFrequency,
        messageActivityTrends: messageActivityTrends?.length
          ? messageActivityTrends
          : mockAnalytics.messageActivityTrends,
        topCategories: topCategories?.length ? topCategories : mockAnalytics.topCategories,
        metrics,
      };

      return result;
    } catch (err) {
      console.warn('Analytics DB fetch failed, using mock:', err.message);
    }
  }

  // Fallback to mock
  return mockAnalytics;
};

module.exports = {
  fetchAnalytics,
  mockAnalytics,
};

