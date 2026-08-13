import Redis from 'ioredis';

import { getEnv } from './env';
import logger from './logger';

const { REDIS_URL } = getEnv();

export const redis = new Redis(REDIS_URL, {
  maxRetriesPerRequest: 3,
  enableReadyCheck: true,
  retryStrategy: (times) => {
    if (times > 3) {
      logger.error('Redis connection failed after 3 retries');
      return null;
    }
    return Math.min(times * 200, 1000);
  },
});

redis.on('connect', () => logger.info('Redis client connected'));
redis.on('error', (err) => logger.error('Redis client error:', err));

export default redis;
