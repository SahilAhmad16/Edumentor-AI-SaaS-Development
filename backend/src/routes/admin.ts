import { Router } from "express";
import { z } from "zod";
import { authenticate, authorize } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { AgentReportModel } from "../models/AgentReport";
import { UserModel } from "../models/User";

const router = Router();

router.get("/metrics", authenticate, authorize(["admin"]), async (_req, res) => {
  const [userCount, reportCount, recentUsage] = await Promise.all([
    UserModel.countDocuments(),
    AgentReportModel.countDocuments(),
    AgentReportModel.find().sort({ createdAt: -1 }).limit(30).select("agentType usageTokens createdAt"),
  ]);

  return res.json({
    users: userCount,
    reportsGenerated: reportCount,
    aiUsageWindow: recentUsage,
  });
});

router.post(
  "/notifications",
  authenticate,
  authorize(["admin"]),
  validateBody(z.object({ title: z.string(), message: z.string(), audience: z.enum(["all", "active", "struggling"]) })),
  async (req, res) => {
    return res.status(201).json({ status: "queued", payload: req.body });
  }
);

export default router;