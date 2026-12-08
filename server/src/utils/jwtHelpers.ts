import jwt, { type JwtPayload, type SignOptions } from "jsonwebtoken";

import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import { UserRole } from "@prisma/client";

export type JwtPayloadData = {
  userId: string;
  email: string;
  role: UserRole;
};

const USER_ROLES = Object.values(UserRole);

const generateToken = (
  payload: JwtPayloadData,
  expiresIn: SignOptions["expiresIn"] = env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
): string => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn,
  });
};

const verifyToken = (token: string): JwtPayloadData => {
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);

    if (typeof decoded === "string") {
      throw new AppError("Invalid Authonetication", 401);
    }

    const payload = decoded as JwtPayload

    if (
      typeof decoded.userId !== "string" ||
      typeof decoded.email !== "string" ||
      typeof decoded.role !== "string" ||
      !USER_ROLES.includes(payload.role as UserRole)
    ) {
      throw new AppError("Invalid authentication token", 401);
    }

    return {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role as UserRole,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw error;
  }
};

const decodeToken = (token: string): JwtPayload | string | null => {
  return jwt.decode(token);
};

export const jwtHelpers = {
  generateToken,
  verifyToken,
  decodeToken,
};
