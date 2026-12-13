import dotenv from "dotenv";
import path from "path";
import { z } from "zod";

// Find .env file from root folder.
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

// Validate loaded env file.
const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  CLIENT_URL: z.url(),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  JWT_SECRET: z
    .string()
    .trim()
    .min(32, "JWT_SECRET must be at least 32 characters"),
  JWT_EXPIRES_IN: z.string().default("15m"),

  // Super Admin
  SUPER_ADMIN_NAME: z.string().trim().min(2),
  SUPER_ADMIN_EMAIL: z.string().email().toLowerCase(),
  SUPER_ADMIN_PASSWORD: z.string().min(12),

  // JWT
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
  JWT_REFRESH_TOKEN_TTL_DAYS: z.coerce.number().default(7),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.log("Invalid environment configuration:");
  console.log(parsedEnv.error.issues);
  process.exit(1);
}

// Validate and export to safe object.
export const env = parsedEnv.data;
