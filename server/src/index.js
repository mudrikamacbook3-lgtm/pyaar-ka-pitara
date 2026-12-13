import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import productRoutes from "./routes/products.js";
import inquiryRoutes from "./routes/inquiries.js";
import authRoutes from "./routes/auth.js";

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL?.split(",") || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 250 }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "Celebration Gifting API" }));
app.use("/api/products", productRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/auth", authRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.name === "ValidationError" ? 400 : 500).json({ message: err.name === "ValidationError" ? err.message : "Something went wrong." });
});

const port = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGODB_URI);
  app.listen(port, () => console.log(`API listening on ${port}`));
} catch (err) {
  console.error("Database connection failed:", err.message);
  process.exit(1);
}
