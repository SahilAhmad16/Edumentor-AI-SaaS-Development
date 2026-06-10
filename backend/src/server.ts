import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import { connectDatabase } from "./config/db";
import { apiRateLimit } from "./middleware/rateLimit";
import authRoutes from "./routes/auth";
import userRoutes from "./routes/users";
import agentRoutes from "./routes/agents";
import adminRoutes from "./routes/admin";
import analyticsRoutes from "./routes/analytics";

async function bootstrap() {
  await connectDatabase(env.mongoUri);

  const app = express();
  app.use(helmet());
  app.use(cors({ origin: true, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
  app.use(apiRateLimit);

  app.get("/health", (_req, res) => res.json({ status: "ok", service: "edumentor-api" }));

  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/users", userRoutes);
  app.use("/api/v1/agents", agentRoutes);
  app.use("/api/v1/admin", adminRoutes);
  app.use("/api/v1/analytics", analyticsRoutes);

  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    return res.status(500).json({ message: "Internal server error", detail: err.message });
  });

  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`EduMentor API listening on port ${env.port}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("Failed to start server", error);
  process.exit(1);
});