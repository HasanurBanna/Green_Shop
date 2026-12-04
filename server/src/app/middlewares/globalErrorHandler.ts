
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
  PrismaClientValidationError,
} from "@prisma/client/runtime/library";

import type { ErrorRequestHandler } from "express";
import {
  JsonWebTokenError,
  TokenExpiredError,
} from "jsonwebtoken";
import multer from "multer";
import { ZodError } from "zod";
import { IGenericErrorMessage } from "../../interfaces/common";
import { AppError } from "../../errors/AppError";
import handleZodError from "../../errors/handleZodError";
import handlePrismaError from "../../errors/handlePrismaError";
import { env } from "../../config/env";



const GlobalErrorHandler: ErrorRequestHandler = (
  error,
  req,
  res,
  next,
): void => {
  if (res.headersSent) {
    next(error);
    return;
  }

  let statusCode = 500;
  let message = "Something went wrong!";
  let errorMessages: IGenericErrorMessage[] = [];

  // 1. App Error
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;

    errorMessages = [
      {
        path: "",
        message: error.message,
      },
    ];
  }

  // 2. Zod Error
  else if (error instanceof ZodError) {
    const simplified = handleZodError(error);

    statusCode = simplified.statusCode;
    message = simplified.message;
    errorMessages = simplified.errorMessages;
  }

  // 3. Prisma Known Error
  else if (error instanceof PrismaClientKnownRequestError) {
    const simplified = handlePrismaError(error);

    statusCode = simplified.statusCode;
    message = simplified.message;
    errorMessages = simplified.errorMessages;
  }

  // 4. Prisma Validation Error
  else if (error instanceof PrismaClientValidationError) {
    statusCode = 400;
    message = "Database query validation failed.";

    errorMessages = [
      { path: "", message },
    ];
  }

  // 5. JWT Expired Error
  else if (error instanceof TokenExpiredError) {
    statusCode = 401;
    message = "Your session has expired. Please log in again.";

    errorMessages = [
      { path: "token", message: "Token expired." },
    ];
  }

  // 6. JWT Invalid Error
  else if (error instanceof JsonWebTokenError) {
    statusCode = 401;
    message = "Invalid authentication token.";

    errorMessages = [
      { path: "token", message },
    ];
  }

  // 7. Multer Error
  else if (error instanceof multer.MulterError) {
    statusCode = 400;

    switch (error.code) {
      case "LIMIT_FILE_SIZE":
        message = "File size is too large.";
        break;

      case "LIMIT_FILE_COUNT":
        message = "Too many files uploaded.";
        break;

      case "LIMIT_UNEXPECTED_FILE":
        message = "Unexpected file field.";
        break;

      case "LIMIT_FIELD_COUNT":
        message = "Too many fields submitted.";
        break;

      default:
        message = "File upload failed.";
    }

    errorMessages = [
      { path: "", message },
    ];
  }

  // 8. Prisma Initialization Error
  else if (error instanceof PrismaClientInitializationError) {
    statusCode = 500;
    message = "Database connection failed.";

    errorMessages = [
      { path: "", message },
    ];
  }

  // 9. Prisma Rust Panic Error
  else if (error instanceof PrismaClientRustPanicError) {
    statusCode = 500;
    message = "A critical database engine error occurred.";

    errorMessages = [
      { path: "", message },
    ];
  }

  // 10. Prisma Unknown Error
  else if (error instanceof PrismaClientUnknownRequestError) {
    statusCode = 500;
    message = "Unknown database error occurred.";

    errorMessages = [
      { path: "", message },
    ];
  }

  // 11. Malformed JSON
  else if (
    error instanceof SyntaxError &&
    "status" in error &&
    error.status === 400 &&
    "body" in error
  ) {
    statusCode = 400;
    message = "Malformed JSON in request body.";

    errorMessages = [
      { path: "", message },
    ];
  }

  // 12. Generic Error
  else if (error instanceof Error) {
    statusCode = 500;

    message =
      env.NODE_ENV === "production"
        ? "Internal server error."
        : error.message;

    errorMessages = [
      { path: "", message },
    ];
  }

  // 13. Unknown Error
  else {
    statusCode = 500;
    message = "An unexpected error occurred.";

    errorMessages = [
      { path: "", message },
    ];
  }

  // Final response
  res.status(statusCode).json({
    success: false,
    message,
    errorMessages,

    ...(env.NODE_ENV === "development" &&
    error instanceof Error
      ? { stack: error.stack }
      : {}),
  });
};

export default GlobalErrorHandler;
