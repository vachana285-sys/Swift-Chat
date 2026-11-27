import client from "prom-client";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";

import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import healthRoutes from "./routes/health.route.js";
import { app, server } from "./lib/socket.js";

// Load environment variables
dotenv.config();

console.log("Starting server...");

const PORT = process.env.PORT || 5001;
console.log("PORT:", PORT);

const __dirname = path.resolve();

/* =========================
   PROMETHEUS CONFIG
   ========================= */

// Collect default Node.js metrics
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

// Expose /metrics endpoint for Prometheus
app.get("/metrics", async (req, res) => {
  try {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
  } catch (err) {
    res.status(500).end(err);
  }
});

/* =========================
   MIDDLEWARES
   ========================= */

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: [
      "https://swift-chat-frontend.vercel.app",
      "https://swiftchat-frontend-eb3s.onrender.com",
      "http://localhost:5173",
      "http://localhost:8080",
      "http://localhost",
    ],
    credentials: true,
  })
);

/* =========================
   ROUTES
   ========================= */

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/health", healthRoutes);

/* =========================
   PRODUCTION FRONTEND
   ========================= */

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

/* =========================
   SERVER START
   ========================= */

server.listen(PORT, () => {
  console.log("server is running on PORT:" + PORT);

  connectDB()
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.error("Database connection failed:", err);
    });
});
