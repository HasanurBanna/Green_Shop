import express, { type Application } from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import compression from "compression";

import { env } from "./config/env";

import notFound from "./app/middlewares/notFound";
import GlobalErrorHandler from "./app/middlewares/globalErrorHandler";
import { AllRouter } from "./app/routes";


const app: Application = express();

// Disable Express signature
app.disable("x-powered-by");

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Response compression
app.use(compression());

// Body parsers
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// Cookie parser
app.use(cookieParser());

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Green Shop API is healthy",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use("/api/v1", AllRouter);

// Not found handler
app.use(notFound);

// Global error handler
app.use(GlobalErrorHandler);

export default app;
