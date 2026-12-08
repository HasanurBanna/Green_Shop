import type { Request, Response, NextFunction } from "express";
import type { UserRole } from "@prisma/client";
import { JwtPayloadData } from "../../utils/jwtHelpers";
import { AppError } from "../../errors/AppError";
import { AuthRequest } from "../../types/auth.types";


const authorize = (...allowedRoles: UserRole[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new AppError("Authentication required", 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError("You do not have permission", 403));
    }

    next();
  };
};

export default authorize;
