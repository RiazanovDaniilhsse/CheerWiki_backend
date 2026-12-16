import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import elementsRouter from "./routes/elements";
import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app = express();
const uploadDir = process.env.UPLOAD_DIR || "./uploads";

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "100mb" }));
app.use("/uploads", express.static(path.resolve(uploadDir)));

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/elements", elementsRouter);

app.use(errorHandler);

export default app;
