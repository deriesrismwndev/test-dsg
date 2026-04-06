import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (process.env.NODE_ENV !== 'test') {
    console.error(err);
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

  // Check for Prisma errors (e.g. record not found on delete/update)
  if (err.name === 'PrismaClientKnownRequestError' || (err as any).code) {
    const code = (err as any).code;

    if (code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Resource not found',
      });
    }

    if (code === 'P2003') {
      return res.status(400).json({
        success: false,
        message: 'Foreign key constraint failed (e.g. invalid category ID)',
      });
    }

    if (code === 'P2002') {
      return res.status(400).json({
        success: false,
        message: 'Unique constraint failed',
      });
    }
  }

  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
  });
};
