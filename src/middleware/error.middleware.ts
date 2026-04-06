import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error('Error:', err.message || err);
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: err.issues.map((e: any) => ({
        path: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  // Handle Prisma stuff
  const code = err.code || (err as any).code;
  if (code) {
    if (code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }
    if (code === 'P2003') {
      return res.status(400).json({ success: false, message: 'Relation error (invalid ID)' });
    }
    if (code === 'P2002') {
      return res.status(400).json({ success: false, message: 'Data already exists' });
    }
  }

  res.status(500).json({
    success: false,
    message: 'Something went wrong',
  });
};
