
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import type {
  IGenericErrorMessage,
  IGenericErrorResponse,
} from "../interfaces/common";

const handlePrismaError = (
  error: PrismaClientKnownRequestError,
): IGenericErrorResponse => {
  let statusCode = 400;
  let message = "Database operation failed.";

  let errorMessages: IGenericErrorMessage[] = [];

  switch (error.code) {
    case "P2002": {
      statusCode = 409;
      message = "Resource already exists.";

      const target = error.meta?.target;
      const field = Array.isArray(target)
        ? target.join(", ")
        : String(target ?? "");

      errorMessages = [{ path: field, message }];
      break;
    }

    case "P2025": {
      statusCode = 404;
      message = "Requested record not found.";
      errorMessages = [{ path: "", message }];
      break;
    }

    case "P2003": {
      statusCode = 409;
      message = "Foreign key constraint failed.";

      errorMessages = [
        {
          path: String(error.meta?.field_name ?? ""),
          message,
        },
      ];
      break;
    }

    default: {
      statusCode = 500;
      message = "Database operation failed.";
      errorMessages = [{ path: "", message }];
    }
  }

  return {
    statusCode,
    message,
    errorMessages,
  };
};

export default handlePrismaError;
