import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { sendResponse } from "../../../shared/sendResponse";
import catchAsync from "../../../shared/catchAsync";
import {
  clearRefreshCookieOptions,
  refreshCookieOptions,
} from "../../../config/cookie";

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

  res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "User logged in successfully",
    data: {
      accessToken: result.accessToken,
      user: result.user,
    },
  });
});

// Refresh Token Controller
const refreshAccessToken = catchAsync(async (req: Request, res: Response) => {
  const data = req.cookies?.refreshToken;
  const result = await authService.refreshAccessToken(data);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Token refreshed successfully",
    data: {
      accessToken: result,
    },
  });
});

// Logout Controller
const logoutUser = catchAsync(async (req: Request, res: Response) => {
  res.clearCookie("refreshToken", clearRefreshCookieOptions);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Logout successful",
  });
});

// ------------------------------------------
// Exports
// ------------------------------------------

export const AuthController = {
  authRegister,
  authLogin,
  refreshAccessToken,
  logoutUser,
};
