import type { ErrorRequestHandler } from "express";

import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import jwt from "jsonwebtoken";
import { AppError } from "../../errors/AppError";
import { env } from "../../config/env";


interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: unknown;
  stack?: string;
}

export const globalErrorHandler: ErrorRequestHandler = (
  error: unknown,
  req,
  res,
  next,
): void => {
  let statusCode = 500;
  let message = "Internal Server Error";
  let errors: unknown;

  // 1. Custom AppError
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  }

  // 2. Zod Validation Error
  else if (error instanceof ZodError) {
    statusCode = 400;
    message = "Validation failed";

    errors = error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
  }

  // 3. Prisma Errors
  else if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case "P2002":
        statusCode = 409;
        message = "Resource already exists";
        errors = error.meta;
        break;

      case "P2025":
        statusCode = 404;
        message = "Requested resource not found";
        break;

      case "P2003":
        statusCode = 400;
        message = "Foreign key constraint failed";
        break;

      default:
        statusCode = 400;
        message = "Database operation failed";
    }
  }

  // 4. JWT Errors
  else if (error instanceof jwt.JsonWebTokenError) {
    statusCode = 401;
    message = "Invalid authentication token";
  } else if (error instanceof jwt.TokenExpiredError) {
    statusCode = 401;
    message = "Authentication token expired";
  }

  // 5. Unknown Error
  else if (error instanceof Error) {
    message = error.message;
  }

  const response: ApiErrorResponse = {
    success: false,
    message,
  };

  if (errors !== undefined) {
    response.errors = errors;
  }

  // Development only
  if (env.NODE_ENV === "development") {
    response.stack = error instanceof Error ? error.stack : undefined;
  }

  res.status(statusCode).json(response);
};
