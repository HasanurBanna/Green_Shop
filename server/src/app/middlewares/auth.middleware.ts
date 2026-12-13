import type { Response, NextFunction } from "express";
import { AuthRequest } from "../../types/auth.types";
import { AppError } from "../../errors/AppError";
import { jwtHelpers } from "../../utils/jwtHelpers";

const auth = () => {
  return (req: AuthRequest, _res: Response, next: NextFunction): void => {
    try {
      // 1. Get authorization header
      const authorization = req.headers.authorization;

      if (!authorization?.startsWith("Bearer ")) {
        throw new AppError("Authentication required", 401);
      }

      // 2. Extract access token
      const token = authorization.split(" ")[1];

      if (!token) {
        throw new AppError("Access token missing", 401);
      }

      // 3. Verify JWT token
      const verifiedUser = jwtHelpers.verifyAccessToken(token);

      // 4. Store user information in request
      req.user = verifiedUser;

      // 5. Continue to next middleware
      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;
