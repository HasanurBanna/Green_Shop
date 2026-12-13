import express from "express";
import { RequestValidation } from "../../middlewares/validateRequest";
import { AuthValidation } from "./auth.validation";
import { AuthController } from "./auth.controller";

const router = express.Router();

router.post(
  "/register",
  RequestValidation.validateRequest(AuthValidation.register),
  AuthController.authRegister,
);
router.post(
  "/refresh-token",
  // RequestValidation.validateRequest(AuthValidation.register),
  AuthController.refreshAccessToken,
);
router.post(
  "/logout",
  // RequestValidation.validateRequest(AuthValidation.register),
  AuthController.logoutUser,
);

export const AuthRouter = router;
