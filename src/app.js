import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import routes from "./routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Rate Limiter
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  })
);

// Routes
app.use("/api/v1", routes);

// Health check
app.get("/health", (_, res) => {
  res.status(200).json({ status: "OK" });
});

export default app;
