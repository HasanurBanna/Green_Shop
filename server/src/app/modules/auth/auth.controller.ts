import type { Request, Response } from "express";
import { authService } from "./auth.service";
import { sendResponse } from "../../../shared/sendResponse";

const authRegister = async (req: Request, res: Response) => {
  const data = req.body;
  const result = await authService.authRegister(data);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: "User create successfully",
    data: result,
  });
};


export const AuthController = {
    authRegister,
}