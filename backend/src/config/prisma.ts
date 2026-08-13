import { PrismaClient } from '@prisma/client';

import { getEnv } from './env';
import logger from './logger';

const { NODE_ENV } = getEnv();

const prismaClient = new PrismaClient({
  log:
    NODE_ENV === 'development'
      ? [
          { emit: 'event', level: 'query' },
          { emit: 'event', level: 'info' },
          { emit: 'event', level: 'warn' },
          { emit: 'event', level: 'error' },
        ]
      : [{ emit: 'event', level: 'error' }],
});

prismaClient.$on('error', (e) => {
  logger.error('Prisma error:', e);
});

export default prismaClient;
