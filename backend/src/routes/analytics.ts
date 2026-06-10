import { Router } from "express";
import { authenticate } from "../middleware/auth";
import { LearningProgressModel } from "../models/LearningProgress";

const router = Router();

router.get("/overview", authenticate, async (req, res) => {
  const progress = await LearningProgressModel.findOne({ userId: req.user!.id });
  return res.json({
    learningHours: progress?.learningHours ?? 0,
    completedSkills: progress?.completedSkills ?? 0,
    careerReadinessScore: progress?.careerReadinessScore ?? 0,
    interviewPerformance: progress?.interviewPerformance ?? 0,
    resumeImprovementTrends: progress?.resumeTrend ?? [],
  });
});

export default router;