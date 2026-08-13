import { Request, Response, NextFunction } from 'express';

import logger from '../config/logger';
import { AppError, ValidationError } from '../utils/AppError';

interface ErrorResponse {
  success: boolean;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
    stack?: string;
  };
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: { code: 'NOT_FOUND', message: 'Resource not found' },
  });
}

export function errorHandler(err: Error, _req: Request, res: Response, next: NextFunction): void {
  if (res.headersSent) {
    return next(err);
  }

  let status = 500;
  const body: ErrorResponse = {
    success: false,
    error: { code: 'INTERNAL_ERROR', message: 'Internal server error' },
  };

  if (err instanceof ValidationError) {
    status = err.statusCode;
    body.error.code = err.code;
    body.error.message = err.message;
    body.error.details = err.errors;
  } else if (err instanceof AppError) {
    status = err.statusCode;
    body.error.code = err.code;
    body.error.message = err.message;
  } else {
    logger.error('Unhandled error:', err);
  }

  if (process.env.NODE_ENV === 'development' && status >= 500) {
    body.error.stack = err.stack;
  }

  res.status(status).json(body);
}
