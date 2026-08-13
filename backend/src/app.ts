import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';

import { getEnv } from './config/env';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

const env = getEnv();

const app = express();

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN || true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Logging
app.use(
  morgan('dev', {
    skip: (req) => req.url === '/health' || env.NODE_ENV === 'test',
  })
);

// Health check
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes (to be added in Phase 2)
// app.use('/api/v1', routes);

// 404 + error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
