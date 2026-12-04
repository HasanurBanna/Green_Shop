import type { Request, Response, NextFunction } from "express";

const notFound = (req: Request, _res: Response, next: NextFunction): void => {
  const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);

  next(error);
};

export default notFound;
