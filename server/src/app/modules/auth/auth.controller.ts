import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { sendResponse } from "../../../shared/sendResponse";
import catchAsync from "../../../shared/catchAsync";

// Register
const authRegister = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await authService.authRegister(data);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User create successfully",
    data: result,
  });
});

// Login
const authLogin = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;
  const result = await authService.authLogin(data);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User logged in successfully",
    data: result,
  });
});
export const AuthController = {
  authRegister,
};
