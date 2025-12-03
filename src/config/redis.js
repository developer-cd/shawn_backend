// Redis temporarily disabled - using in-memory storage
// const Redis = require('ioredis');
// const { REDIS_HOST, REDIS_PORT, REDIS_PASSWORD } = process.env;

// const redis = new Redis({
//   host: REDIS_HOST || '127.0.0.1',
//   port: REDIS_PORT ? parseInt(REDIS_PORT, 10) : 6379,
//   password: REDIS_PASSWORD || undefined,
//   lazyConnect: false
// });

// redis.on('error', (err) => {
//   console.error('Redis error', err);
// });

// In-memory storage as fallback
const memoryStore = new Map();

const redis = {
  get: async (key) => {
    const item = memoryStore.get(key);
    if (!item) return null;
    if (item.expiresAt && Date.now() > item.expiresAt) {
      memoryStore.delete(key);
      return null;
    }
    return item.value;
  },
  set: async (key, value, expiry, ttl) => {
    const expiresAt = expiry === 'EX' ? Date.now() + (ttl * 1000) : null;
    memoryStore.set(key, { value, expiresAt });
  },
  del: async (...keys) => {
    keys.forEach(key => memoryStore.delete(key));
  },
  sadd: async (key, value) => {
    const item = memoryStore.get(key);
    if (!item) {
      memoryStore.set(key, { value: new Set([value]), expiresAt: null });
    } else {
      if (!item.value instanceof Set) {
        item.value = new Set([item.value]);
      }
      item.value.add(value);
    }
  },
  smembers: async (key) => {
    const item = memoryStore.get(key);
    if (!item) return [];
    if (item.value instanceof Set) {
      return Array.from(item.value);
    }
    return [item.value];
  },
  expire: async (key, ttl) => {
    const item = memoryStore.get(key);
    if (item) {
      item.expiresAt = Date.now() + (ttl * 1000);
    }
  }
};

module.exports = redis;
