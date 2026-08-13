import winston from 'winston';

import { getEnv } from './env';

const { LOG_LEVEL, NODE_ENV } = getEnv();

const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
);

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.printf((info) => {
    const { timestamp, level, message, ...meta } = info;
    const ts = typeof timestamp === 'string' ? timestamp : new Date().toISOString();
    const msg = typeof message === 'string' ? message : JSON.stringify(message);
    const extra = Object.keys(meta).length ? `\n${JSON.stringify(meta, null, 2)}` : '';

    return `${ts} [${level}]: ${msg}${extra}`;
  }),
);

export const logger = winston.createLogger({
  level: LOG_LEVEL,
  format: logFormat,
  transports: [
    new winston.transports.Console({
      format: NODE_ENV === 'development' ? consoleFormat : logFormat,
    }),
  ],
});

export default logger;
