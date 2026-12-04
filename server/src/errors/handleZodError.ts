import { ZodError } from "zod";
import type {
  IGenericErrorMessage,
  IGenericErrorResponse,
} from "../interfaces/common";

const handleZodError = (error: ZodError): IGenericErrorResponse => {
  const errorMessages: IGenericErrorMessage[] = error.issues.map((issue) => ({
    path: issue.path.map((item) => String(item)).join("."),
    message: issue.message,
  }));

  return {
    statusCode: 400,
    message: "Validation Error",
    errorMessages,
  };
};

export default handleZodError;
