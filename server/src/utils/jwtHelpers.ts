
import jwt, {
  type JwtPayload,
  type SignOptions,
} from "jsonwebtoken";

import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import { UserRole } from "@prisma/client";


// ------------------------------------------
// Types
// ------------------------------------------

export type JwtPayloadData = {
  userId: string;
  email: string;
  role: UserRole;
};

type TokenType = "access" | "refresh";

type JwtPayloadWithType = JwtPayloadData & {
  tokenType: TokenType;
};

// ------------------------------------------
// Constants
// ------------------------------------------

const USER_ROLES = new Set<string>(Object.values(UserRole));

const INVALID_TOKEN = "Invalid authentication";

// ------------------------------------------
// Generate Token
// ------------------------------------------

const generateToken = (
  payload: JwtPayloadData,
  tokenType: TokenType,
): string => {
  const isAccess = tokenType === "access";

  const secret = isAccess
    ? env.JWT_ACCESS_SECRET
    : env.JWT_REFRESH_SECRET;

  const expiresIn = (
    isAccess
      ? env.JWT_ACCESS_EXPIRES_IN
      : env.JWT_REFRESH_EXPIRES_IN
  ) as SignOptions["expiresIn"];

  return jwt.sign(
    {
      ...payload,
      tokenType,
    },
    secret,
    {
      expiresIn,
      algorithm: "HS256",
    },
  );
};

// ------------------------------------------
// Verify Token
// ------------------------------------------

const verifyToken = (
  token: string,
  tokenType: TokenType,
): JwtPayloadData => {
  try {
    const secret =
      tokenType === "access"
        ? env.JWT_ACCESS_SECRET
        : env.JWT_REFRESH_SECRET;

    const decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"],
    });

    if (typeof decoded === "string") {
      throw new AppError(INVALID_TOKEN, 401);
    }

    const payload = decoded as JwtPayload & {
      userId?: unknown;
      email?: unknown;
      role?: unknown;
      tokenType?: unknown;
    };

    if (
      typeof payload.userId !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.role !== "string" ||
      payload.tokenType !== tokenType ||
      !USER_ROLES.has(payload.role)
    ) {
      throw new AppError(INVALID_TOKEN, 401);
    }

    return {
      userId: payload.userId,
      email: payload.email,
      role: payload.role as UserRole,
    };
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError("Invalid or expired token", 401);
  }
};

// ------------------------------------------
// Access Token
// ------------------------------------------

const generateAccessToken = (
  payload: JwtPayloadData,
): string => generateToken(payload, "access");

const verifyAccessToken = (
  token: string,
): JwtPayloadData => verifyToken(token, "access");

// ------------------------------------------
// Refresh Token
// ------------------------------------------

const generateRefreshToken = (
  payload: JwtPayloadData,
): string => generateToken(payload, "refresh");

const verifyRefreshToken = (
  token: string,
): JwtPayloadData => verifyToken(token, "refresh");

// ------------------------------------------
// Exports
// ------------------------------------------

export const jwtHelpers = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
