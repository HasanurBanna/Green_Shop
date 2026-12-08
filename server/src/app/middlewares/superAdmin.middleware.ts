import type { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/auth.types";
import { AppError } from "../../errors/AppError";
import { UserRole } from "@prisma/client";

const superAdmin = (
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
): void => {
  if (!req.user) {
    return next(new AppError("Authentication required", 401));
  }

  if (req.user.role !== UserRole.SUPER_ADMIN) {
    return next(new AppError("Access denied", 403));
  }

  next();
};

export default superAdmin;