import { PrismaClient } from '@prisma/client';

import { getEnv } from './env';
import logger from './logger';

const { NODE_ENV } = getEnv();

const prismaClient = new PrismaClient(
  NODE_ENV === 'development'
    ? { log: ['query', 'info', 'warn', 'error'] }
    : { log: ['error'] },
);

prismaClient.$on('error', (e) => {
  logger.error('Prisma error:', e);
});

export default prismaClient;
