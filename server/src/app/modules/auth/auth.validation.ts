import { z } from "zod";

// Register Validation
const register = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name cannot exceed 50 characters"),

    email: z.string().email("Invalid email address").toLowerCase(),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password cannot exceed 128 characters"),

    phone: z
      .string()
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number cannot exceed 15 digits")
      .optional(),
  }),
  param: z.object({
    name: z.string(),
  }),
});

// Login Validation
const login = z.object({
  body: z.object({
    email: z.string().email("Invalid email address").toLowerCase(),

    password: z.string().min(1, "Password is required"),
  }),
});

// Refresh Token Validation
const refreshToken = z.object({
  cookies: z.object({
    refreshToken: z.string().min(1, "Refresh token is required"),
  }),
});

// Change Password Validation
const changePassword = z.object({
  body: z.object({
    oldPassword: z.string().min(1, "Old password is required"),

    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .max(128, "New password cannot exceed 128 characters"),
  }),
});

// Forgot Password Validation
const forgotPassword = z.object({
  body: z.object({
    email: z.string().email("Invalid email address").toLowerCase(),
  }),
});

// Reset Password Validation
const resetPassword = z.object({
  body: z.object({
    token: z.string().min(1, "Reset token is required"),

    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password cannot exceed 128 characters"),
  }),
});

export const AuthValidation = {
  register,
  login,
  refreshToken,
  changePassword,
  forgotPassword,
  resetPassword,
};

export type RegisterInput = z.infer<typeof register>["body"];

export type LoginInput = z.infer<typeof login>["body"];

export type RefreshTokenInput = z.infer<typeof refreshToken>["cookies"];

export type ChangePasswordInput = z.infer<typeof changePassword>["body"];

export type ForgotPasswordInput = z.infer<typeof forgotPassword>["body"];

export type ResetPasswordInput = z.infer<typeof resetPassword>["body"];
