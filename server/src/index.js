// src/index.js
import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";

import { connectDB } from "./db/connect.js";
import plantsRouter from "./routes/plants.js";
import { notFound, errorHandler } from "./middleware/errors.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(morgan("dev"));
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(rateLimit({ windowMs: 60 * 1000, max: 200 }));

// Health Check
app.get("/api/health", (_req, res) =>
  res.json({ ok: true, ts: new Date().toISOString() })
);

// Routes
app.use("/api/plants", plantsRouter);

// Error Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 8080;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ Missing MONGODB_URI. Copy .env.example -> .env and fill it.");
  process.exit(1);
}

connectDB(MONGODB_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`🚀 Server running http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ DB connect failed", err);
    process.exit(1);
  });
