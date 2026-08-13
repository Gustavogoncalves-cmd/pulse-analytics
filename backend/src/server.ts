import app from './app';
import { getEnv } from './config/env';
import logger from './config/logger';

const env = getEnv();

const server = app.listen(env.PORT, () => {
  logger.info(`🚀 Pulse Analytics API running on port ${env.PORT} (${env.NODE_ENV})`);
});

function shutdown(signal: string): void {
  logger.info(`${signal} received, shutting down gracefully...`);
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

export default server;
