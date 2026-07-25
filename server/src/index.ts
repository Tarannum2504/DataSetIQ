import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import recommendRouter from "./routes/recommend";
import kaggleRouter from "./routes/kaggle";
import resumeRouter from "./routes/resume";
import readmeRouter from "./routes/readme";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:3000";

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// CORS configuration
app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  })
);

app.use(express.json());

// Rate limiter for recommendation endpoint (10 requests per minute per IP)
const recommendLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { message: "Too many recommendation requests from this IP. Please try again in a minute." },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api/recommend", recommendLimiter);
app.use("/api", recommendRouter);
app.use("/api", kaggleRouter);
app.use("/api", resumeRouter);
app.use("/api", readmeRouter);

app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
